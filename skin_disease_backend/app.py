from flask import Flask, request, jsonify, send_from_directory, redirect, url_for, render_template
import tensorflow as tf
from tensorflow.keras.preprocessing import image
import numpy as np
import os
from keras.layers import TFSMLayer
from flask_sqlalchemy import SQLAlchemy
from datetime import datetime
from flask_cors import CORS, cross_origin
from werkzeug.security import generate_password_hash, check_password_hash

# Define the React build folder
REACT_BUILD_DIR = os.path.join('templates', 'skin_disease_frontend', 'build')

app = Flask(
    __name__,
    static_folder=os.path.join(REACT_BUILD_DIR, 'static'),  # React static assets
    template_folder=REACT_BUILD_DIR  # React index.html location
)

# Enable CORS for specified frontend origins
CORS(app, resources={r"/*": {"origins": ["http://localhost:3000", "http://127.0.0.1:3000"]}})

MODEL_PATH = "model/finetune_LR_default20_new"
CLASS_NAMES = ['Acne', 'Eczema', 'Fungal Infection', 'Normal', 'Psoriasis', 'Rosacea', 'Vitiligo']

if not os.path.exists(MODEL_PATH):
    raise FileNotFoundError(f"Model path not found at {MODEL_PATH}")

saved_model_layer = TFSMLayer(MODEL_PATH, call_endpoint="serving_default")
model = tf.keras.Sequential([saved_model_layer])
print("Loaded TFSMLayer model successfully.")

UPLOAD_FOLDER = 'static/uploads'
os.makedirs(UPLOAD_FOLDER, exist_ok=True)
app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER

instance_path = os.path.join(app.root_path, 'instance')
os.makedirs(instance_path, exist_ok=True)

db_path = os.path.join(instance_path, 'predictions.db')
app.config['SQLALCHEMY_DATABASE_URI'] = f'sqlite:///{db_path}'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db = SQLAlchemy(app)

# ---------------- DATABASE MODELS ----------------
class Prediction(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    filename = db.Column(db.String(255), nullable=False)
    predicted_class = db.Column(db.String(50), nullable=False)
    confidence = db.Column(db.Float, nullable=False)
    timestamp = db.Column(db.DateTime, default=datetime.utcnow)

    def __repr__(self):
        return f"<Prediction {self.predicted_class} ({self.confidence}%)>"

class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(120), nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password = db.Column(db.String(255), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def __repr__(self):
        return f"<User {self.email}>"

class Metadata(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    age_range = db.Column(db.String(20), nullable=False)
    gender = db.Column(db.String(20), nullable=False)
    skin_type = db.Column(db.String(50), nullable=False)
    symptoms = db.Column(db.Text, nullable=False)
    duration = db.Column(db.String(50), nullable=False)
    height = db.Column(db.Float, nullable=True)
    weight = db.Column(db.Float, nullable=True)
    occupation = db.Column(db.String(100), nullable=True)
    timestamp = db.Column(db.DateTime, default=datetime.utcnow)

    def __repr__(self):
        return f"<Metadata {self.id} - {self.age_range}>"

# ✅ NEW: FEEDBACK MODEL
class Feedback(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_email = db.Column(db.String(120), nullable=False)
    user_name = db.Column(db.String(120), nullable=False)
    mood = db.Column(db.String(50), nullable=False)
    rating = db.Column(db.Integer, nullable=False)
    comments = db.Column(db.Text, nullable=True)
    timestamp = db.Column(db.DateTime, default=datetime.utcnow)

    def __repr__(self):
        return f"<Feedback from {self.user_email} - {self.mood}>"

# ---------------- IMAGE PREPROCESSING ----------------
def preprocess_image(file_path, target_size=(224, 224)):
    img = image.load_img(file_path, target_size=target_size)
    x = image.img_to_array(img)
    x = np.expand_dims(x, axis=0) / 255.0
    return x

# ---------------- PREDICTION ROUTES ----------------
@app.route('/predict', methods=['POST'])
@cross_origin(origin='http://localhost:3000')
def predict():
    if 'image' not in request.files:
        return jsonify({'error': 'No image uploaded'}), 400
    file = request.files['image']
    if file.filename == '':
        return jsonify({'error': 'Empty filename'}), 400

    file_path = os.path.join(app.config['UPLOAD_FOLDER'], file.filename)
    file.save(file_path)

    try:
        x = preprocess_image(file_path)
        preds_raw = model(x)
        if isinstance(preds_raw, dict):
            preds = list(preds_raw.values())[0].numpy()
        else:
            preds = preds_raw.numpy()

        class_index = int(np.argmax(preds))
        confidence = float(np.max(preds))
        predicted_class = CLASS_NAMES[class_index]

        record = Prediction(
            filename=file.filename,
            predicted_class=predicted_class,
            confidence=round(confidence * 100, 2)
        )
        db.session.add(record)
        db.session.commit()

        return jsonify({
            'predicted_class': predicted_class,
            'confidence': round(confidence * 100, 2)
        })
    except Exception as e:
        return jsonify({'error': f'Prediction failed: {str(e)}'}), 500

@app.route('/results', methods=['GET'])
@cross_origin(origin='http://localhost:3000')
def get_results():
    all_records = Prediction.query.order_by(Prediction.id.desc()).all()
    data = [{
        'id': r.id,
        'filename': r.filename,
        'predicted_class': r.predicted_class,
        'confidence': r.confidence,
        'timestamp': r.timestamp
    } for r in all_records]
    return jsonify(data)

# ---------------- AUTH ROUTES ----------------
@app.route('/signup', methods=['POST'])
@cross_origin(origin='http://localhost:3000')
def signup():
    data = request.get_json()
    name = data.get('name')
    email = data.get('email')
    password = data.get('password')

    if not name or not email or not password:
        return jsonify({'error': 'All fields are required'}), 400

    if User.query.filter_by(email=email).first():
        return jsonify({'error': 'User already exists. Please log in.'}), 400

    hashed_password = generate_password_hash(password)
    new_user = User(name=name, email=email, password=hashed_password)
    db.session.add(new_user)
    db.session.commit()

    return jsonify({'message': 'Signup successful! Please log in.'}), 201

@app.route('/login', methods=['POST'])
@cross_origin(origin='http://localhost:3000')
def login():
    data = request.get_json()
    email = data.get('email')
    password = data.get('password')

    user = User.query.filter_by(email=email).first()
    if not user:
        return jsonify({'error': 'User not found. Please sign up first.'}), 404
    if not check_password_hash(user.password, password):
        return jsonify({'error': 'Invalid password.'}), 401

    return jsonify({
        'message': 'Login successful',
        'user': {'name': user.name, 'email': user.email}
    }), 200

# ---------------- METADATA SUBMISSION ROUTE ----------------
@app.route('/submit_metadata', methods=['POST'])
@cross_origin(origin='http://localhost:3000')
def submit_metadata():
    data = request.get_json(force=True)
    if not data:
        return jsonify({'error': 'No JSON received'}), 400

    try:
        metadata = Metadata(
            age_range=data['ageRange'],
            gender=data['gender'],
            skin_type=data['skinType'],
            symptoms=data['symptoms'],
            duration=data['duration'],
            height=float(data['height']) if data.get('height') else None,
            weight=float(data['weight']) if data.get('weight') else None,
            occupation=data.get('occupation')
        )
        db.session.add(metadata)
        db.session.commit()
        return jsonify({'message': 'Metadata submitted successfully!'}), 201
    except Exception as e:
        return jsonify({'error': f'Failed to save metadata: {str(e)}'}), 500

# ✅ NEW: FEEDBACK SUBMISSION ROUTE
@app.route('/submit_feedback', methods=['POST'])
@cross_origin(origin='http://localhost:3000')
def submit_feedback():
    data = request.get_json()

    try:
        user_name = data.get('user_name')
        user_email = data.get('user_email')
        mood = data.get('mood')
        rating = data.get('rating')
        comments = data.get('comments', '')

        if not (user_email and mood and rating):
            return jsonify({'error': 'Missing required fields'}), 400

        feedback = Feedback(
            user_email=user_email,
            user_name=user_name,
            mood=mood,
            rating=rating,
            comments=comments
        )
        db.session.add(feedback)
        db.session.commit()

        return jsonify({'message': 'Feedback submitted successfully!'}), 201

    except Exception as e:
        return jsonify({'error': f'Failed to save feedback: {str(e)}'}), 500

# ---------------- UPLOAD ROUTES ----------------
@app.route('/upload', methods=['GET'])
@cross_origin(origin='http://localhost:3000')
def upload_page():
    return send_from_directory(app.template_folder, 'index.html')

@app.route('/upload_image', methods=['POST'])
@cross_origin(origin='http://localhost:3000')
def upload_image():
    if 'image' not in request.files:
        return jsonify({'error': 'No image part'}), 400
    file = request.files['image']
    if file.filename == '':
        return jsonify({'error': 'No selected file'}), 400
    file_path = os.path.join(app.config['UPLOAD_FOLDER'], file.filename)
    file.save(file_path)
    return jsonify({'message': 'File uploaded successfully', 'filename': file.filename}), 200

# ---------------- REACT SPA FALLBACK ----------------
@app.route('/', defaults={'path': ''})
@app.route('/<path:path>')
def serve_react_app(path):
    full_path = os.path.join(app.template_folder, path)
    if path != "" and os.path.exists(full_path):
        return send_from_directory(app.template_folder, path)
    else:
        return send_from_directory(app.template_folder, 'index.html')

# ---------------- RUN APP ----------------
if __name__ == '__main__':
    with app.app_context():
        db.create_all()
        print("✅ Database tables created successfully!")
    app.run(debug=True)

Skin Disease Prediction Web Application – Non-Cancerous Skin Disease Detection Using Deep Learning

 Project Overview

This project is a full-stack web application that predicts non-cancerous skin diseases using deep learning.
The system uses MobileNetV2, DenseNet121, and EfficientNetB0 trained models and exposes prediction functionality through a Flask backend API, with a separate frontend for user interaction.

Because datasets and trained models exceed GitHub storage limits, all heavy files are provided via Google Drive links inside the models/ and dataset/ folders.

🧠 Deep Learning Models Used

We trained three CNN-based architectures for comparison:

1️⃣ MobileNetV2

Train/Test/Val Split: 50% / 25% / 25%

Train Accuracy: 99.72%

Test Accuracy: 96%

Google Colab Training Notebook:
https://colab.research.google.com/drive/1cyCLZnmNPULxbahVlEd5xW-cvw9yqNfl?usp=drive_link

Model Folder (Drive):
https://drive.google.com/drive/folders/1HfvH1kE8DbCBMKCjEaKYFCpI_MtL31TK?usp=drive_link

2️⃣ DenseNet121

Train/Test/Val Split: 80% / 10% / 10%

Train Accuracy: 92%

Test Accuracy: 95%

Google Colab Training Notebook:
https://colab.research.google.com/drive/1NIACA7Su5h0RkEK4O2JyURdQi2zhjwir?usp=drive_link

Model Folder (Drive):
https://drive.google.com/drive/folders/1SYlx27Cm51i6VJzhMqmRGy2sHuEJGK3p?usp=drive_link

3️⃣ EfficientNetB0

Train/Test/Val Split: 70% / 15% / 15%

Train Accuracy: 97%

Test Accuracy: 97%

Google Colab Training Notebook:
https://colab.research.google.com/drive/1yZ1Z_plv6N15FeplT_0fFDyWCNivdVw4?usp=drive_link

Model Folder (Drive):
https://drive.google.com/drive/folders/11c1kPDk2RxJ0VyviT4pNQq7Ir28qSJ3x?usp=drive_link

📂 Dataset Information

Datasets for each model are stored separately due to large size.

Model	Dataset Link
MobileNetV2	https://drive.google.com/drive/folders/1rxXYN27onM7TQtXl42ABi5v5vuOlPSQ1?usp=drive_link

DenseNet121	https://drive.google.com/drive/folders/1Z9obGZ-nxSwe9evdCMKpjVKWavwodvgn?usp=drive_link

EfficientNetB0	https://drive.google.com/drive/folders/1zI6GWnM3-jg6MDJqdBs89dnXuO33pBuh?usp=drive_link
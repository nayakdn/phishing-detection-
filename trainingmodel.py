# train_model.py
import pandas as pd
import tensorflow as tf
from sklearn.model_selection import train_test_split

# 1. Load a real dataset (e.g., UCI Phishing Dataset)
data = pd.read_csv('phishing_data.csv') 
X = data.drop('label', axis=1)
y = data['label']

# 2. Build a Neural Network
model = tf.keras.Sequential([
    tf.keras.layers.Dense(16, activation='relu', input_shape=(X.shape[1],)),
    tf.keras.layers.Dense(8, activation='relu'),
    tf.keras.layers.Dense(1, activation='sigmoid') # Output: 0 (Safe) to 1 (Phish)
])

model.compile(optimizer='adam', loss='binary_crossentropy', metrics=['accuracy'])
model.fit(X, y, epochs=20)

# 3. Save for the Web (This creates the 'model.json' you need!)
import tensorflowjs as tfjs
tfjs.converters.save_keras_model(model, 'web_model')

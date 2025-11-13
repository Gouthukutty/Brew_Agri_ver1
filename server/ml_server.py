from flask import Flask, request, jsonify
from flask_cors import CORS
import os
import io
from PIL import Image
import numpy as np
import logging

app = Flask(__name__)
CORS(app)

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

MODEL_PATH = os.path.join(os.path.dirname(__file__), '..', 'ml', 'coffee_model')
MODEL = None
CLASS_NAMES = ['healthy', 'diseased']

TF_AVAILABLE = False
try:
    import tensorflow as tf
    TF_AVAILABLE = True
    logger.info('TensorFlow import succeeded: %s', tf.__version__)
    if os.path.exists(MODEL_PATH):
        try:
            MODEL = tf.keras.models.load_model(MODEL_PATH)
            logger.info('Loaded model from %s', MODEL_PATH)
        except Exception as le:
            logger.exception('Failed to load model from %s: %s', MODEL_PATH, le)
            MODEL = None
    else:
        logger.info('No model found at %s - server will return mock responses', MODEL_PATH)
except Exception as e:
    logger.warning('TensorFlow not available or failed to load model: %s', e)
    MODEL = None


def preprocess_image(img: Image.Image, target_size=(224, 224)):
    img = img.convert('RGB')
    img = img.resize(target_size)
    arr = np.array(img).astype('float32') / 255.0
    arr = np.expand_dims(arr, axis=0)
    return arr


MOCK_RESPONSE = {
  "plantType": "coffee",
  "healthStatus": "diseased",
  "confidence": 0.87,
  "diseases": [
    {
      "name": "Leaf Blight",
      "severity": "Medium",
      "description": "Brown irregular spots observed on leaf surface, indicating fungal infection.",
      "treatment": "Spray fungicide containing Mancozeb or Copper Oxychloride. Avoid water stagnation."
    }
  ],
  "nutrients": { "nitrogen": "low", "phosphorus": "optimal", "potassium": "low", "otherDeficiencies": "Possible calcium deficiency" },
  "overallRecommendations": [
    "Remove infected leaves to prevent spread.",
    "Improve air circulation around plants.",
    "Apply organic compost with balanced NPK ratio."
  ]
}


@app.route('/predict', methods=['POST'])
def predict():
    if 'image' not in request.files:
        return jsonify({'error': 'No image provided'}), 400

    file = request.files['image']
    img = Image.open(io.BytesIO(file.read()))

    if MODEL is None:
        # return mock
        return jsonify(MOCK_RESPONSE)

    try:
        x = preprocess_image(img)
        preds = MODEL.predict(x)
        top = preds[0].argmax()
        confidence = float(preds[0][top])
        label = CLASS_NAMES[top] if top < len(CLASS_NAMES) else 'unknown'

        # Build a simple result format. For a real model you'd map to diseases etc.
        result = {
            'plantType': 'coffee',
            'healthStatus': 'healthy' if label == 'healthy' else 'diseased',
            'confidence': confidence,
            'diseases': [] if label == 'healthy' else [
                {
                    'name': 'suspected_disease',
                    'severity': 'Medium',
                    'description': 'Model indicates possible disease in leaves',
                    'treatment': 'Inspect and apply appropriate fungicide'
                }
            ],
            'nutrients': { 'nitrogen': 'unknown', 'phosphorus': 'unknown', 'potassium': 'unknown', 'otherDeficiencies': '' },
            'overallRecommendations': ['Follow up with manual inspection', 'Use preventive measures']
        }
        return jsonify(result)
    except Exception as e:
        print('Prediction error:', e)
        return jsonify(MOCK_RESPONSE)


if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)

@app.route('/', methods=['GET'])
def health():
    """Health endpoint showing model and tensorflow availability."""
    return jsonify({
        'ok': True,
        'tensorflow_available': TF_AVAILABLE,
        'model_loaded': MODEL is not None,
        'model_path': MODEL_PATH,
    })

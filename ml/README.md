Coffee plant ML training and inference

Requirements (create a virtualenv and install):

  python -m venv .venv
  .venv\Scripts\activate    # Windows PowerShell
  pip install -r ml/requirements.txt

Training:

- Arrange your images in `data/train/healthy`, `data/train/diseased`, `data/val/healthy`, `data/val/diseased`.
- Run:

  python ml/train_coffee_model.py --data_dir data --output_model ml/coffee_model --epochs 10

This will save a TensorFlow SavedModel to `ml/coffee_model`.


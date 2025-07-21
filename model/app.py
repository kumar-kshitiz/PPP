from flask import Flask, request, jsonify
import joblib
import numpy as np

model = joblib.load('placement_model.pkl')
scaler = joblib.load('scaler.pkl')

app = Flask(__name__)

@app.route('/predict', methods=['POST'])
def predict():
    data = request.get_json()

    age = int(data['age'])
    internships = int(data['internships'])
    cgpa = float(data['cgpa'])
    backlogs = int(data['backlogs'])
    stream = data['specialization']
    gender = data['gender']
    print(age, internships, cgpa, backlogs)
    # One-hot encoding
    streams = {
        'computer-science': [1, 0, 0, 0, 0],
        'electrical': [0, 1, 0, 0, 0],
        'electronics': [0, 0, 1, 0, 0],
        'information-technology': [0, 0, 0, 1, 0],
        'mechanical': [0, 0, 0, 0, 1],
    }
    stream_vals = streams.get(stream, [0, 0, 0, 0, 0])
    gender_val = 1 if gender.lower() == 'male' else 0

    features = np.array([[age, internships, cgpa, backlogs] + stream_vals + [gender_val]])
    features_scaled = scaler.transform(features)

    prediction = model.predict(features_scaled)
    probability = model.predict_proba(features_scaled)

    placement_per_chance = probability[0][1]*100

    return jsonify({
        # 'prediction': prediction,
        'placement_precent': placement_per_chance
    })

if __name__ == '__main__':
    app.run(debug=True)
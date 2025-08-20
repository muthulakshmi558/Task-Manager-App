from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Enable cross-origin requests for React frontend

# In-memory tasks
tasks = [
    {"id": 1, "title": "Finish project report"},
    {"id": 2, "title": "Buy groceries"},
    {"id": 3, "title": "Call John"}
]

@app.route('/api/tasks', methods=['GET'])
def get_tasks():
    return jsonify(tasks)

@app.route('/api/tasks', methods=['POST'])
def add_task():
    data = request.json
    if not data or 'title' not in data or not data['title'].strip():
        return jsonify({"error": "Task title required"}), 400
    
    new_id = max(task['id'] for task in tasks) + 1 if tasks else 1
    new_task = {"id": new_id, "title": data['title']}
    tasks.append(new_task)
    return jsonify(new_task), 201

@app.route('/api/tasks/<int:task_id>', methods=['DELETE'])
def delete_task(task_id):
    global tasks
    tasks = [task for task in tasks if task['id'] != task_id]
    return jsonify({"message": "Task deleted"}), 200

if __name__ == "__main__":
    app.run(debug=True)

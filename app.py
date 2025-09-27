from flask import Flask, render_template, jsonify, request
import random, json

app = Flask(__name__)

# Charger les expressions
with open("expressions.json", encoding="utf-8") as f:
    EXPRESSIONS = json.load(f)

# Scores
scores = {"groupe1": 0, "groupe2": 0}
WIN_SCORE = 20  # score pour gagner

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/random-expression")
def random_expression():
    expr = random.choice(EXPRESSIONS)
    return jsonify(expr)

@app.route("/add-point", methods=["POST"])
def add_point():
    global scores
    data = request.json
    group = data.get("group")
    winner = None
    if group in scores:
        scores[group] += 1
        if scores[group] >= WIN_SCORE:
            winner = group
    return jsonify({"scores": scores, "winner": winner})

@app.route("/scores")
def get_scores():
    return jsonify(scores)

@app.route("/reset")
def reset():
    global scores
    scores = {"groupe1": 0, "groupe2": 0}
    return jsonify(scores)

if __name__ == "__main__":
    app.run(debug=True)

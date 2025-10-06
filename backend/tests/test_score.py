# Simple test for scoring logic
def test_scoring_logic():
    user_answers = {'1': 2, '2': 3}
    correct_options = {1: 2, 2: 2}
    score = sum(1 for qid, ans in user_answers.items() if ans == correct_options[int(qid)])
    assert score == 1

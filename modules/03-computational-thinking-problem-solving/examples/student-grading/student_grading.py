"""Illustrative student grading example for Module 03.

The grade bands are fictional teaching rules, not an official grading policy.
"""

import math


def classify_score(raw_score):
    """Return a grade or a clear validation message."""
    try:
        score = float(raw_score)
    except (TypeError, ValueError):
        return "Invalid score: enter a numeric value."

    if not math.isfinite(score) or score < 0 or score > 100:
        return "Invalid score: value must be between 0 and 100."

    if score >= 80:
        return "A"
    if score >= 70:
        return "B"
    if score >= 60:
        return "C"
    if score >= 50:
        return "D"
    return "F"


def main():
    raw_score = input("Enter score (0-100): ")
    print("Result:", classify_score(raw_score))


if __name__ == "__main__":
    main()

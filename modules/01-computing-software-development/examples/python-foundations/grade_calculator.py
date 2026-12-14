"""A beginner-friendly grade calculator for Module 01, Session 01B."""


def calculate_grade(score: float) -> str:
    """Return the example grade category for a score between 0 and 100."""
    if not 0 <= score <= 100:
        raise ValueError("Score must be between 0 and 100.")

    if score >= 80:
        return "A"
    if score >= 70:
        return "B"
    if score >= 60:
        return "C"
    if score >= 50:
        return "D"
    return "F"


def parse_score(raw_score: str) -> float:
    """Convert user input to a finite score in the inclusive range 0–100."""
    try:
        score = float(raw_score)
    except (TypeError, ValueError) as error:
        raise ValueError("Enter a valid numeric score.") from error

    if not __import__("math").isfinite(score):
        raise ValueError("Score must be a finite number.")

    if not 0 <= score <= 100:
        raise ValueError("Score must be between 0 and 100.")

    return score


def main() -> None:
    """Collect input and display a grade result."""
    learner_name = input("Learner name: ").strip()
    if not learner_name:
        print("A learner name is required.")
        return

    try:
        score = parse_score(input("Score (0-100): ").strip())
    except ValueError as error:
        print(f"Invalid score: {error}")
        return

    grade = calculate_grade(score)
    print(f"Result for {learner_name}")
    print(f"Score: {score:.1f}")
    print(f"Grade: {grade}")


if __name__ == "__main__":
    main()

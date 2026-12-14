import unittest

from grade_calculator import calculate_grade, parse_score


class GradeCalculatorTests(unittest.TestCase):
    def test_grade_boundaries(self):
        cases = [
            (100, "A"), (80, "A"), (79.99, "B"),
            (70, "B"), (69.99, "C"), (60, "C"),
            (59.99, "D"), (50, "D"), (49.99, "F"), (0, "F"),
        ]
        for score, expected in cases:
            with self.subTest(score=score):
                self.assertEqual(calculate_grade(score), expected)

    def test_parse_valid_score(self):
        self.assertEqual(parse_score("78.5"), 78.5)

    def test_parse_rejects_non_numeric_input(self):
        with self.assertRaisesRegex(ValueError, "numeric"):
            parse_score("seventy")

    def test_parse_rejects_non_finite_values(self):
        for value in ("nan", "inf", "-inf"):
            with self.subTest(value=value):
                with self.assertRaisesRegex(ValueError, "finite"):
                    parse_score(value)

    def test_parse_rejects_out_of_range_values(self):
        for value in ("-0.1", "100.1"):
            with self.subTest(value=value):
                with self.assertRaisesRegex(ValueError, "between 0 and 100"):
                    parse_score(value)

    def test_calculate_grade_rejects_out_of_range_values(self):
        for score in (-1, 101):
            with self.subTest(score=score):
                with self.assertRaises(ValueError):
                    calculate_grade(score)


if __name__ == "__main__":
    unittest.main()

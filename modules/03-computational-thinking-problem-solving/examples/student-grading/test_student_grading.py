"""Automated tests for the illustrative grading algorithm."""

import unittest

from student_grading import classify_score


class GradeClassificationTests(unittest.TestCase):
    def test_lower_boundary(self):
        self.assertEqual(classify_score("0"), "F")

    def test_pass_boundary_below(self):
        self.assertEqual(classify_score("49"), "F")

    def test_pass_boundary(self):
        self.assertEqual(classify_score("50"), "D")

    def test_grade_boundaries(self):
        self.assertEqual(classify_score("60"), "C")
        self.assertEqual(classify_score("70"), "B")
        self.assertEqual(classify_score("80"), "A")

    def test_upper_boundary(self):
        self.assertEqual(classify_score("100"), "A")

    def test_below_valid_range(self):
        self.assertIn("Invalid score", classify_score("-1"))

    def test_above_valid_range(self):
        self.assertIn("Invalid score", classify_score("101"))

    def test_non_numeric_input(self):
        self.assertIn("Invalid score", classify_score("abc"))

    def test_decimal_input(self):
        self.assertEqual(classify_score("79.5"), "B")

    def test_nan_is_rejected(self):
        self.assertIn("Invalid score", classify_score("nan"))

    def test_infinity_is_rejected(self):
        self.assertIn("Invalid score", classify_score("inf"))


if __name__ == "__main__":
    unittest.main()

import unittest
from pricing import minimum, problem, suggest


class PricingTest(unittest.TestCase):
    def test_suggest(self):
        self.assertEqual(suggest(7.64), 12.5)
        self.assertEqual(suggest('23.41'), 37.0)
        self.assertEqual(suggest(20), 31.5)

    def test_suggest_never_below_minimum(self):
        for c in range(500, 8000, 7):
            self.assertGreaterEqual(suggest(c / 100), float(minimum(c / 100)))

    def test_problem(self):
        self.assertIsNone(problem(54.5, 'EUR', 27.49))
        self.assertIsNone(problem(31.46, 'EUR', 20))
        self.assertIn('20.50', problem(19, 'EUR', 13))
        self.assertIsNotNone(problem(0))
        self.assertIsNotNone(problem(30, 'USD', 10))


if __name__ == '__main__':
    unittest.main()

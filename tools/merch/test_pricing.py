import unittest
from pricing import price


class PricingTest(unittest.TestCase):
    def test_rule(self):
        self.assertEqual(price(7.64), 12.5)
        self.assertEqual(price('23.41'), 37.0)
        self.assertEqual(price(20), 31.5)

    def test_never_below_30_percent(self):
        for c in range(500, 8000, 7):
            self.assertGreaterEqual(price(c / 100) + 1e-9, c / 100 * 1.21 * 1.30)


if __name__ == '__main__':
    unittest.main()

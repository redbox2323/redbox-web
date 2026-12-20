# python3 tools/merch/test_merge.py
import os, sys, unittest
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from merge import merge


def piece(color, sizes, vid):
    v = {color + '|' + s: [vid + i, 500 + i, 9000 + i] for i, s in enumerate(sizes)}
    return {'slug': 'a-tee', 'title': 'A Tee', 'colors': [{'n': color}], 'sizes': list(sizes), 'prices': {k: x[1] for k, x in v.items()}}, v


class Merge(unittest.TestCase):
    def test_same_slug_becomes_one_product(self):
        products, catalog = [], {}
        merge(products, catalog, *piece('Black', ['S', 'M'], 1))
        merge(products, catalog, *piece('White', ['M', 'L'], 10))
        self.assertEqual(len(products), 1)
        self.assertEqual([c['n'] for c in products[0]['colors']], ['Black', 'White'])
        self.assertEqual(products[0]['sizes'], ['S', 'M', 'L'])
        self.assertEqual(set(products[0]['prices']), {'Black|S', 'Black|M', 'White|M', 'White|L'})
        self.assertEqual(set(catalog['a-tee']['v']), set(products[0]['prices']))
        self.assertEqual(catalog['a-tee']['v']['White|M'][0], 10)

    def test_repeated_colour_is_refused(self):
        products, catalog = [], {}
        merge(products, catalog, *piece('Black', ['S'], 1))
        with self.assertRaises(ValueError):
            merge(products, catalog, *piece('Black', ['S'], 10))
        self.assertEqual(catalog['a-tee']['v']['Black|S'][0], 1)

    def test_other_slug_stays_separate(self):
        products, catalog = [], {}
        merge(products, catalog, *piece('Black', ['S'], 1))
        item, v = piece('Black', ['S'], 10); item['slug'] = 'b-tee'
        merge(products, catalog, item, v)
        self.assertEqual([p['slug'] for p in products], ['a-tee', 'b-tee'])


if __name__ == '__main__':
    unittest.main()

# Záběry do galerie pro každý blank (mockups.py --gallery): klíč v merch-media.js -> (kategorie, pohled) v Printful mockup styles.
# "detail" (výřez motivu) se vyrábí zvlášť. Dámské kusy mají vždy ženský model.
W, W2, M = "Women's", "Women's 2", "Men's"
SHOTS = {
 360: {'back': ('Ghost', 'Back'), 'model': (W, 'Front'), 'model-back': (W, 'Back'), 'left': (W, 'Left'), 'right': (W, 'Right'), 'life': ("Women's Lifestyle", 'Front')},
 780: {'back': ('Ghost', 'Back'), 'model': (W, 'Front'), 'model-back': (W, 'Back'), 'left': (W, 'Left Front'), 'life': ('Flat Lifesytle', 'Front')},
 586: {'back': ('Ghost', 'Back'), 'model': (W, 'Front'), 'model-back': (W, 'Back'), 'left': (W2, 'Left Front'), 'right': (M, 'Right'), 'life': ("Men's 2", 'Front')},
 825: {'back': ('Ghost', 'Back'), 'model': (W2, 'Front'), 'model-back': (W, 'Back'), 'left': (W, 'Left'), 'right': ('Ghost', 'Right'), 'life': ("Women's Lifestyle", 'Front')},
 1464: {'front': ('Flat', 'Front'), 'back': ('Ghost', 'Back')},
 810: {'back': ('Ghost', 'Back'), 'model': (W, 'Front'), 'left': (W, 'Left Front'), 'right': ('Ghost', 'Right'), 'life': (M, 'Front')},
 664: {'back': ('Flat', 'Back'), 'model': (W, 'Front'), 'model-back': (W, 'Back'), 'left': (W, 'Left'), 'right': (W, 'Right'), 'life': ("Women's Lifestyle", 'Front')},
 411: {'back': ('Ghost', 'Back'), 'model': (W, 'Front'), 'model-back': (W, 'Back'), 'left': (W, 'Left Front'), 'right': (W, 'Right Front'), 'life': ("Women's Lifestyle", 'Front')},
 380: {'back': ('Ghost', 'Back'), 'model': (W, 'Front'), 'model-back': (W, 'Back'), 'left': (W, 'Left Front'), 'right': (W, 'Right Front'), 'life': ("Women's 3", 'Front')},
 819: {'back': ('Ghost', 'Back'), 'model': (W, 'Front'), 'model-back': (W, 'Back'), 'left': ('Ghost', 'Left'), 'right': (W, 'Right Front'), 'life': ("Women's Lifestyle", 'Front')},
 832: {'back': ('Ghost', 'Back'), 'model': (W, 'Front'), 'model-back': (W, 'Back'), 'left': (W, 'Left Front'), 'right': ('Ghost', 'Right'), 'life': ("Women's Lifestyle", 'Front')},
 943: {'back': ('Ghost', 'Back'), 'model': (W, 'Front'), 'model-back': (W, 'Back'), 'left': (W, 'Left Front'), 'right': (M, 'Right Front'), 'life': (M, 'Front')},
 206: {'back': ('Flat', 'Back'), 'model': (W, 'Front'), 'model-back': (W2, 'Back'), 'left': ('Flat', 'Left Front'), 'right': ('Flat', 'Right Front'), 'life': ("Women's Lifestyle 3", 'Front')},
 449: {'model': (W, 'Front'), 'model-back': (W, 'Back'), 'left': (W, 'Left'), 'life': ("Women's Lifestyle", 'Front'), 'fabric': ('Product details', 'Product details')},
 1553: {'fabric': ('Product details', 'Product details')},
 367: {'model': (W, 'Front'), 'life': ('Flat Lifestyle', 'Front'), 'fabric': ('Product details', 'Product details')},
 382: {'back': ('Flat', 'Back'), 'left': ('Flat', 'Left'), 'right': ('Flat', 'Right'), 'life': ('Lifestyle', 'Front'), 'fabric': ('Product details', 'Product details')},
 19: {'back': ('Default', 'Handle on Left'), 'right': ('Lifestyle 2', 'Handle on Right'), 'life': ('Environment', 'Office environment'), 'life2': ('Lifestyle 3', 'Handle on Right')},   # motiv je jen na straně s uchem vpravo
 300: {'front': ('Flat', 'Front'), 'right': ('Flat', 'Handle on Right'), 'left': ('Lifestyle 2', 'Handle on Left'), 'life': ('Lifestyle 3', 'Front'), 'life2': ('Lifestyle', 'Handle on Right')},
}
# Odchylky: záběr, který by opakoval hlavní fotku, se nahradí jiným (None = vynechat)
OVERRIDE = {
 'mr-signature-6400': {'life': ("Women's 3", 'Front')},
 'mr-sunray-1012': {'left': None},
 'mr-signature-white-1012': {'life': None},
 'mr-sunray-pink-emb-polo-sols11362': {'life': (M, 'Left Front')},
 'mr-sunray-pink-emb-polo-64800l': {'life': ("Women's Lifestyle 2", 'Front')},
 'mr-sunray-side-maroon-emb-cap-6245cm': {'model': (W, 'Left Side'), 'right': ('Flat', 'Right Side'), 'life': ("Women's Lifestyle 3", 'Left Side')},
}
# Hlavní fotka podle výběru v Printfulu (záběr s modelem nebo scénou); ostatní mají hlavní fotku samotného výrobku
STARRED = {'mr-signature-6400', 'mr-sunray-1012', 'mr-signature-white-1012', 'mr-signature-1717', 'mr-signature-satw002',
           'mr-sunray-pink-emb-polo-sols11362', 'mr-sunray-pink-emb-polo-64800l', 'mr-signature-m2580', 'mr-sunray-side-maroon-emb-cap-6245cm'}

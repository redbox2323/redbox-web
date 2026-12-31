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
 692: {'back': ('Ghost', 'Back'), 'model': (W, 'Front'), 'model-back': (W, 'Back'), 'left': (M, 'Left Front'), 'right': ('Ghost', 'Right'), 'life': ("Women's Lifestyle", 'Front')},
 713: {'back': ('Ghost', 'Back'), 'model': (W, 'Front'), 'model-back': (M, 'Back'), 'left': (W, 'Left'), 'right': ('Ghost', 'Right'), 'life': ("Women's Lifestyle", 'Front')},
 1686: {'back': ('Flat', 'Back'), 'left': ('Flat', 'Left Front'), 'right': ('Flat', 'Right Front')},
 1678: {},
 1677: {},
 1439: {'back': ('Flat', 'Back')},
 340: {'back': ('Ghost', 'Back'), 'model': (M, 'Front'), 'model-back': (M, 'Back'), 'left': (M, 'Left'), 'right': ("Men's 3", 'Right Front'), 'life': ("Men's Lifestyle", 'Front')},
 294: {'back': ('Ghost', 'Back'), 'model': (M, 'Front'), 'model-back': (M, 'Back'), 'left': (M, 'Left Front'), 'right': (M, 'Right Front'), 'life': ("Men's Lifestyle", 'Front')},
 327: {'back': ('Flat', 'Back'), 'model': (W, 'Front'), 'model-back': (M, 'Back'), 'left': ('Flat', 'Left Side'), 'right': ('Flat 2', 'Right Front'), 'life': ("Women's Lifestyle 2", 'Front'), 'fabric': ('Product details', 'Product details')},
 304: {'model': ('Person', 'Person'), 'life': ('Lifestyle 2', 'Front'), 'life2': ('Lifestyle 4', 'Front'), 'fabric': ('Product details', 'Product details')},
 682: {'life': ('Lifestyle', 'Front'), 'life2': ('Lifestyle 3', 'Front'), 'fabric': ('Product details', 'Product details')},
 186: {'model': (M, 'Left'), 'left': ('Flat', 'Sock Outside'), 'right': ('Flat', 'Sock Inside'), 'life': ("Women's Lifestyle", 'Left'), 'life2': ('Flat lifestyle', 'Left')},
 300: {'front': ('Flat', 'Front'), 'right': ('Flat', 'Handle on Right'), 'left': ('Lifestyle 2', 'Handle on Left'), 'life': ('Lifestyle 3', 'Front'), 'life2': ('Lifestyle', 'Handle on Right')},
 71: {'back': ('Ghost', 'Back'), 'model': ("Women's 3", 'Front'), 'model-back': ("Women's 3", 'Back'), 'left': ("Men's 2", 'Left Front'), 'right': ("Women's 4", 'Right Front'), 'life': ("Men's Lifestyle", 'Front')},
 356: {'back': ('Ghost', 'Back'), 'model': (W, 'Front'), 'model-back': (W, 'Back'), 'left': (M, 'Left Front'), 'right': (W, 'Right Front'), 'life': ("Women's Lifestyle", 'Front')},
 734: {'model': (W, 'Front'), 'model-back': ("Men's 2", 'Back'), 'left': ("Men's 2", 'Left Front'), 'right': ("Men's 2", 'Right Front'), 'life': ("Women's Lifestyle", 'Front')},
 892: {'back': ('Ghost', 'Back'), 'model': (W, 'Front'), 'model-back': (W, 'Back'), 'left': (M, 'Left Front'), 'right': (W, 'Right Front'), 'life': ('Duet', 'Front')},
 532: {'back': ('Flat', 'Back'), 'model': (W, 'Front'), 'left': ('Flat', 'Left Front'), 'right': ('Flat', 'Right Front'), 'life': (M, 'Front'), 'fabric': ('Product details', 'Product details')},
 605: {'left': ('Flat 2', 'Front'), 'right': ('Flat 3', 'Front'), 'life': ('Lifestyle', 'Front'), 'life2': ('Lifestyle 3', 'Front')},
 83: {'back': ('Default', 'Back'), 'model': ('Person', 'Front'), 'life': ('Lifestyle', 'Front Lifestyle 2'), 'life2': ('Lifestyle 4', 'Front')},
 505: {'life': ('Lifestyle', 'Front'), 'life2': ('Lifestyle 2', 'Front')},
 673: {'left': ('Flat Lifestyle', 'Front'), 'life': ('Lifestyle', 'Front'), 'life2': ('Lifestyle 4', 'Front')},
 839: {'back': ('Ghost', 'Back'), 'model': (W, 'Front'), 'model-back': (W, 'Back'), 'left': ('Ghost', 'Left'), 'right': ('Ghost', 'Right'), 'life': (M, 'Back')},
 320: {'back': ('Ghost', 'Back'), 'model': (W, 'Front'), 'model-back': (W, 'Back'), 'left': (M, 'Left Front'), 'right': (W, 'Right Front'), 'life': ("Men's Lifestyle", 'Front')},
 257: {'back': ('Flat', 'Back'), 'model': (M, 'Front'), 'model-back': (M, 'Back'), 'left': (M, 'Left'), 'right': (M, 'Right'), 'life': ("Men's 4", 'Front')},
 262: {'back': ('Default', 'Back'), 'model': (W, 'Front'), 'model-back': (M, 'Front'), 'life': ("Women's Lifestyle", 'Front')},
 84: {'left': ('Flat', 'Front'), 'model': ('Multi-product', 'Front'), 'right': ('On Hanger', 'Front'), 'life': ('Lifestyle 2', 'Mockup'), 'life2': ('Flat Lifestyle', 'Mockup')},
 474: {'left': ('Lifestyle 2', 'Front'), 'right': ('Lifestyle 4', 'Front'), 'life': ('Lifestyle', 'Front'), 'life2': ('Lifestyle 3', 'Front'), 'fabric': ('Product details', 'Product detail 2')},
 686: {'right': ('Flat', 'Front'), 'left': ('Lifestyle 2', 'Front'), 'model': ('Lifestyle 5', 'Front'), 'life': ('Lifestyle 8', 'Front'), 'life2': ('Lifestyle 3', 'Front')},
 601: {'right': ('Lifestyle', 'Right'), 'left': ('Lifestyle 2', 'Front'), 'model': ('Lifestyle 3', 'Front'), 'life': ('Lifestyle 4', 'Front'), 'life2': ('Lifestyle 5', 'Front')},
 394: {'life': ('Lifestyle', 'Front'), 'fabric': ('Product details', 'Product details')},
 403: {'left': ('Flat', 'Left'), 'right': ('Flat', 'Right'), 'life': ('Lifestyle', 'Front'), 'life2': ('Lifestyle 2', 'Front')},
 653: {'left': ('Flat', 'Left'), 'right': ('Flat', 'Right'), 'life': ('Lifestyle', 'Front'), 'life2': ('Lifestyle 2', 'Front')},
 755: {'back': ('Flat', 'Back'), 'model': (W, 'Front'), 'model-back': (W, 'Back'), 'left': ('Flat', 'Left Front'), 'right': ('Flat', 'Right Front'), 'life': (W2, 'Front'), 'fabric': ('Product details', 'Product details')},
 252: {'back': ('Flat', 'Back'), 'model': (W, 'Front'), 'left': ('Flat', 'Left Front'), 'right': ('Flat', 'Right Front'), 'life': ("Women's Lifestyle", 'Front')},
 1638: {'back': ('Flat', 'Back')},
 1710: {'back': ('Flat', 'Back'), 'left': ('Flat', 'Left Front'), 'right': ('Flat', 'Right Front')},
}
# Odchylky: záběr, který by opakoval hlavní fotku, se nahradí jiným (None = vynechat)
OVERRIDE = {
 'ls-connline-1566': {'life': (M, 'Front')},   # motiv je jen vepředu
 'ls-conn-socks': {'model': ("Men's 3", 'Left'), 'left': ('On Model', 'Left'), 'right': ('Flat Lifestyle 3', 'Right'), 'life': ("Women's Lifestyle 2", 'Left'), 'life2': ('Flat lifestyle', 'Left')},
 'ls-soft-1566': {'back': None, 'front': ('Ghost', 'Front')},   # motiv je na zádech, hlavní fotka jsou záda
 'ls-lookback-m2480': {'back': None, 'front': ('Ghost', 'Front')},   # motiv je na zádech, hlavní fotka jsou záda
 'tm-wordmark-6400': {'life': ("Women's 3", 'Front')},
 'mr-signature-6400': {'life': ("Women's 3", 'Front')},
 'mr-sunray-1012': {'left': None},
 'mr-signature-white-1012': {'life': None},
 'mr-sunray-pink-emb-polo-sols11362': {'life': (M, 'Left Front')},
 'mr-sunray-pink-emb-polo-64800l': {'life': ("Women's Lifestyle 2", 'Front')},
 'ls-line-notebook': {'left': ('Lifestyle 2', 'Front'), 'right': ('Lifestyle 4', 'Front')},
 'ls-node-m2480': {'left': (W, 'Left'), 'right': (M, 'Left')},   # motiv i na levém rukávu
 'mr-sunray-side-maroon-emb-cap-6245cm': {'model': (W, 'Left Side'), 'right': ('Flat', 'Right Side'), 'life': ("Women's Lifestyle 3", 'Left Side')},
}
# Hlavní fotka podle výběru v Printfulu (záběr s modelem nebo scénou); ostatní mají hlavní fotku samotného výrobku
STARRED = {'mr-signature-6400', 'mr-sunray-1012', 'mr-signature-white-1012', 'mr-signature-1717', 'mr-signature-satw002',
           'mr-sunray-pink-emb-polo-sols11362', 'mr-sunray-pink-emb-polo-64800l', 'mr-signature-m2580', 'mr-sunray-side-maroon-emb-cap-6245cm',
           'tm-wordmark-6400', 'tm-logo-6400', 'tm-pick-1717', 'tm-stack-5082', 'tm-logo-5082', 'tm-wordmark-m2580', 'tm-pick-m2580', 'tm-pick-zip-ls14003'}
# Motiv složený v editoru Printfulu z více vrstev nemá použitelný soubor: vezme se stejný motiv z jiného produktu (id), případně s vlastními polohami vrstev.
ART = {
 ('tm-hat-zip-ls14003', 'front'): (510933239, None),
 ('tm-pick-zip-ls14003', 'front'): (510945050, None),
 ('tm-hats-1012', 'front'): (510933962, [{'width': 2.3279, 'height': 1.7058, 'top': 1.9472, 'left': x} for x in (0.0111, 2.339, 4.6669)]),
}

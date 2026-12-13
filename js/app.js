class Shawarma {
    #title;
    #description;
    #composition;
    #price;
    #currency;

    constructor(title, description, composition, price, currency) {
        this.#title       = title;
        this.#description = description;
        this.#composition = composition;
        this.#price       = price;
        this.#currency    = currency;
    }

    get title()       { return this.#title; }
    get description() { return this.#description; }
    get composition() { return this.#composition; }
    get price()       { return this.#price; }
    get currency()    { return this.#currency; }
}

function add_shawarma_HTML(idTag, shawarma) {
    const menu   = document.getElementById(idTag);
    const menuUl = menu?.querySelector('ul');

    if (!menuUl) return;

    const lastHref = menuUl.querySelector('li:last-child a')?.getAttribute('href') ?? '';
    const match    = lastHref.match(/-(\d+)$/);
    const value    = match ? Number(match[1]) + 1 : 1;
    const id       = `dish-${value}`;


    const newLi = document.createElement('li');
    const newA  = document.createElement('a');

    newA.setAttribute('href', `#${id}`);
    newA.textContent = shawarma.title;

    newLi.appendChild(newA);
    menuUl.appendChild(newLi);


    const detail = document.createElement('div');
    detail.id        = id;
    detail.className = 'dish-detail';

    const h2 = document.createElement('h2');
    h2.textContent = shawarma.title;

    const p = document.createElement('p');
    p.textContent = `${shawarma.composition} ${shawarma.price} ${shawarma.currency}`;

    const close = document.createElement('a');
    close.href        = `#${idTag}`;
    close.textContent = 'Закрыть';

    detail.append(h2, p, close);
    menu.appendChild(detail);
}

function pickRandom(array, count) {
    const copy = [...array];
    const result = [];

    while (result.length < count && copy.length > 0) {
        const index = Math.floor(Math.random() * copy.length);
        result.push(copy.splice(index, 1)[0]);
    }

    return result;
}

const shawarmas = [
    new Shawarma("Шаурма классическая",   "Default",  "Лаваш, курица, соус",                        250, "₽"),
    new Shawarma("Шаурма с Индии",   "India",    "Для ценителей.",                                  199, "₽"),
    new Shawarma("Шаурма острая",         "Mexico",   "Лаваш, курица, халапеньо, острый соус",      280, "₽"),
    new Shawarma("Шаурма с говядиной",    "Default",  "Лаваш, говядина, овощи, соус",               320, "₽"),
    new Shawarma("Шаурма вегетарианская", "Green",    "Лаваш, овощи, хумус, зелень",                210, "₽"),
    new Shawarma("Шаурма с сыром",        "Cheese",   "Лаваш, курица, сыр, соус",                   290, "₽"),
    new Shawarma("Шаурма с беконом",      "Smoky",    "Лаваш, курица, бекон, соус",                 330, "₽"),
    new Shawarma("Шаурма гриль",          "Grill",    "Лаваш, курица гриль, овощи, соус",           300, "₽"),
    new Shawarma("Шаурма с рыбой",        "Sea",      "Лаваш, рыба, овощи, лимонный соус",          340, "₽"),
    new Shawarma("Шаурма с креветками",   "Sea",      "Лаваш, креветки, овощи, соус",               390, "₽"),
    new Shawarma("Шаурма с фалафелем",    "Vegan",    "Лаваш, фалафель, овощи, хумус",              230, "₽"),
    new Shawarma("Шаурма с тофу",         "Vegan",    "Лаваш, тофу, овощи, соус",                   240, "₽"),
    new Shawarma("Шаурма с бараниной",    "Default",  "Лаваш, баранина, овощи, соус",               350, "₽"),
    new Shawarma("Шаурма с индейкой",     "Light",    "Лаваш, индейка, овощи, лёгкий соус",         280, "₽"),
    new Shawarma("Шаурма с ананасом",     "Hawaii",   "Лаваш, курица, ананас, соус",                300, "₽"),
    new Shawarma("Шаурма с грибами",      "Mushroom", "Лаваш, курица, грибы, соус",                 310, "₽"),
    new Shawarma("Шаурма с авокадо",      "Green",    "Лаваш, курица, авокадо, овощи",              330, "₽"),
    new Shawarma("Шаурма с чеддером",     "Cheese",   "Лаваш, говядина, чеддер, соус",              340, "₽"),
    new Shawarma("Шаурма с брынзой",      "Cheese",   "Лаваш, курица, брынза, зелень",              310, "₽"),
    new Shawarma("Шаурма с халапеньо",    "Mexico",   "Лаваш, курица, халапеньо, сыр, соус",        300, "₽"),
];

const selected = pickRandom(shawarmas, 12);

selected.forEach(shawarma => add_shawarma_HTML('menu', shawarma));
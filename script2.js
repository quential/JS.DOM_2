var cats = /** @class */ (function () {
    function cats(div, name, img_link, age, rate, favourite, description, id) {
        this.div = div;
        this.name = name;
        this.img_link = img_link;
        this.age = age;
        this.rate = rate;
        this.favourite = favourite;
        this.description = description;
        this.id = id;
    }
    cats.prototype.showInfo = function () {
        var wrapper = document.getElementById('wrapper');
        wrapper.style.fontFamily = 'Century Gothic, sans-serif';
        //добавление атрибута в контейнере
        var cat = document.createElement('div');
        cat.setAttribute('class', "".concat(this.div));
        cat.style.display = 'flex';
        cat.style.justifyContent = 'center';
        cat.style.alignItems = 'center';
        cat.style.flexDirection = 'column';
        wrapper.appendChild(cat);
        console.log(wrapper);
        // Имя
        var name = document.createElement('h1');
        name.textContent = "".concat(this.name);
        cat.appendChild(name);
        // Картинка
        var image = document.createElement('img');
        image.style.width = '300px';
        image.src = "".concat(this.img_link);
        cat.appendChild(image);
        // Возраст
        var whatAge = "";
        if (this.age === 1) {
            whatAge = "год";
        }
        else if (this.age === 2 || this.age === 3 || this.age === 4) {
            whatAge = "года";
        }
        else {
            whatAge = "лет";
        }
        var age = document.createElement('h2');
        age.textContent = "\u0412\u043E\u0437\u0440\u0430\u0441\u0442: ".concat(this.age, " ").concat(whatAge);
        cat.appendChild(age);
        // Оценка
        var rate = document.createElement('h2');
        rate.textContent = "\u041E\u0446\u0435\u043D\u043A\u0430: ".concat(this.rate, "/10");
        cat.appendChild(rate);
        // Любимчик
        var answer = "";
        if (this.favourite === true) {
            answer = "да";
        }
        else {
            answer = "нет";
        }
        var favourite = document.createElement('h2');
        favourite.textContent = "\u041B\u044E\u0431\u0438\u043C\u0447\u0438\u043A: ".concat(answer);
        cat.appendChild(favourite);
        // Описание
        var description = document.createElement('h3');
        description.textContent = "\u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435: ".concat(this.description);
        description.style.marginLeft = '800px';
        description.style.marginRight = '800px';
        cat.appendChild(description);
    };
    return cats;
}());
var lara = new cats('cat-1', 'Лара', 'https://www.friendforpet.ru/api/sites/default/files/2021-09/167200DD-A44F-4845-8D4D-ACCFC180165A.jpeg', 8, 7, false, 'Лара – шотландская вислоухая, у нее остеохондродисплазия. Лара спокойная, очень ласковая и контактная. Болезнь не лечится и специального ухода не нужно.', 1);
lara.showInfo();
var bazil = new cats('cat-2', 'Базиль', 'https://www.friendforpet.ru/api/sites/default/files/2022-01/064AEBCB-45EC-4CE7-AB13-C65F10F00B7B.jpeg', 2, 10, false, 'Внимательный, активный и ласковый. Любит играть, катать мяч, и мурчать на пледе рядом с людьми! Прилично воспитан, приучен к лотку. Вакцинирован, имеет ветеринарный паспорт.', 2);
bazil.showInfo();
var rish = new cats('cat-3', 'Риш', 'https://www.friendforpet.ru/api/sites/default/files/2022-01/_DM34706.JPG', 1, 10, true, 'Риш любит лесенки, канаты. Очень активный и дружелюбный кот. Риш полностью здоров, привит, кастрирован. Использует лоточек и очень аккуратен.', 3);
rish.showInfo();
var elli = new cats('cat-4', 'Элли', 'https://www.friendforpet.ru/api/sites/default/files/2022-01/1_25.jpg', 4, 8, false, 'Элли обладает мягким и добрым характером. Очень любит всевозможные лакомства и вкусно покушать. Не доверяет людям, потребуется время, чтобы стать ей другом. Приучена к лотку и когтеточке.', 4);
elli.showInfo();
var charli = new cats('cat-5', 'Чарли', 'https://www.friendforpet.ru/api/sites/default/files/2022-01/%D0%BB%D0%B5%D0%B2%D0%B83_%D0%B0%D0%BB%D0%B5%D0%BA%D1%81.jpg', 1, 8, false, 'Чёрно-белый юный котофилософ очень любит размышлять и быть наедине. Пока что не доверяет людям, не агрессивный. Ладит с другими животными, приучен к лотку и когтеточке.', 5);
charli.showInfo();
var stefani = new cats('cat-6', 'Стефани', 'https://www.friendforpet.ru/api/sites/default/files/2022-01/4_30.jpg', 6, 9, false, 'Прелестная Стефани – трогательная, добродушная и очень-очень общительная девочка как никто другой нуждается в заботе и любви. Приучена к лотку и когтеточке.', 6);
stefani.showInfo();
var dusa = new cats('cat-7', 'Дуся', 'https://www.friendforpet.ru/api/sites/default/files/2022-02/B1444207-6EE3-4BA4-97F7-2F9666AE2F63.jpeg', 1, 9, false, 'Дусеньке около 1 года с небольшим, здорова, привита, стерилизована. Лоточек и когтеточку знает прекрасно. Очень общительная и нежная, хочет постоянного внимания.', 7);
dusa.showInfo();
var bruno = new cats('cat-8', 'Бруно', 'https://www.friendforpet.ru/api/sites/default/files/2022-01/IMG-20211223-WA0049.jpg', 1, 10, false, 'Очаровательный активный кот Бруно, находится в постоянном движении! Очаровательный и ласковый кот. Приучен к лотку, ладит с другими котами, привит.', 8);
bruno.showInfo();
var lar = new cats('cat-9', 'Лар', 'https://www.friendforpet.ru/api/sites/default/files/2022-01/%D1%81%D0%B2%D0%B5%D1%82%D0%BB%D1%8F%D1%87%D0%BE%D0%BA4_%D0%B0%D0%BB%D0%B5%D0%BA%D1%81.jpg', 1, 9, true, 'Немного боязливый, но очень добрый и нежный кот Светлячок. Приучен к лотку и когтеточке, ладит с детьми, привит. Станет вам хорошим другом.', 9);
lar.showInfo();

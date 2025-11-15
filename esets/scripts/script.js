const reviews = [
    { 
        name: "Иван Петров", 
        text: "Отличный продукт! Очень доволен качеством и скоростью работы.", 
        rating: 4.5 
    },
    { 
        name: "Мария Сидорова", 
        text: "Очень понравилось обслуживание. Персонал вежливый и компетентный.", 
        rating: 5 
    },
    { 
        name: "Петр Иванов", 
        text: "Нормально, но есть куда расти. В целом впечатление положительное.", 
        rating: 3 
    },
    { 
        name: "Ольга Козлова", 
        text: "Хороший сервис, но есть небольшие недочеты.", 
        rating: 3.8 
    },
    { 
        name: "Алексей Смирнов", 
        text: "Разочарован. Ожидал гораздо большего за такие деньги.", 
        rating: 1.5 
    },
    { 
        name: "Светлана Николаева", 
        text: "Ужасный сервис. Долго ждала ответа.", 
        rating: 0.5 
    }
];

const cards = document.createElement('div')
cards.className = 'cards'
document.body.appendChild(cards)


function createStars(rating) {
    const starWrapper = document.createElement('div');
    starWrapper.className = 'starWrapper';

    const emptyStars = document.createElement('div');
    emptyStars.className = 'stars emptyStar';

    const fullStars = document.createElement('div');
    fullStars.className = 'stars fullStar';


    for (let i = 0; i < 5; i++) {

        const emptyStar = document.createElement('span');
        emptyStar.textContent = '★';
        emptyStars.appendChild(emptyStar);

        const fullStar = document.createElement('span');
        fullStar.textContent = '★';
        fullStars.appendChild(fullStar);
    }

    //rating / 5 - рейтинг делим на 5 и умножаем на 100% ищем процент числа
    fullStars.style.width = `${(rating / 5) * 100}%`;

    starWrapper.appendChild(emptyStars);
    starWrapper.appendChild(fullStars);

    return starWrapper;
}


reviews.forEach((rev) => {
    const review = document.createElement('div');
    review.className = 'review'

    const nameCard = document.createElement('p');
    nameCard.className = 'nameCard';
    nameCard.innerText = rev.name;

    const textCard = document.createElement('p');
    textCard.className = 'textCard';
    textCard.innerText = rev.text;

    const rating = document.createElement('p');
    rating.className = 'rating';
    

    const stars = createStars(rev.rating);

    review.append(nameCard)
    review.append(textCard)
    review.append(stars)
    
    cards.append(review)

})
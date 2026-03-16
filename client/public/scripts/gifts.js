const mainContent = document.getElementById('main-content');
const giftContent = document.getElementById('gift-content');

const renderGifts = async () => {

    const response = await fetch('/gifts');
    const data = await response.json();

    if (data) {
        data.map(gift => {
            const card = document.createElement('div');
            card.classList.add('card');

            const topContainer = document.createElement('div');
            topContainer.classList.add('top-container');

            const bottomContainer = document.createElement('div');
            bottomContainer.classList.add('bottom-container');

            topContainer.style.backgroundImage = `url(${gift.image})`;

            const giftName = document.createElement('h3');
            giftName.textContent = gift.name;
            bottomContainer.appendChild(giftName);

            const giftPrice = document.createElement('p');
            giftPrice.textContent = 'Price: ' + gift.pricePoint;
            bottomContainer.appendChild(giftPrice);

            const giftAudience = document.createElement('p');
            giftAudience.textContent = 'Great for: ' + gift.audience;
            bottomContainer.appendChild(giftAudience);

            const moreInfo = document.createElement('a');
            moreInfo.textContent = 'Read More >';
            moreInfo.setAttribute('role', 'button');
            moreInfo.href = `/gifts/${gift.id}`;
            bottomContainer.appendChild(moreInfo);

            card.appendChild(topContainer);
            card.appendChild(bottomContainer);
            mainContent.appendChild(card);
        });
    } else {
        const message = document.createElement('h2');
        message.textContent = 'No gifts available 😢';
        mainContent.appendChild(message);
    }
};

const renderGift = async () => {
    const requestedID = parseInt(window.location.href.split('/').pop());

    const response = await fetch('/gifts');
    const data = await response.json();

    let gift;
    gift = data.find(gift => gift.id === requestedID);

    if (gift) {
        document.getElementById('image').src = gift.image
        document.getElementById('name').textContent = gift.name
        document.getElementById('submittedBy').textContent = 'Submitted by: ' + gift.submittedBy
        document.getElementById('pricePoint').textContent = 'Price: ' + gift.pricePoint
        document.getElementById('audience').textContent = 'Great For: ' + gift.audience
        document.getElementById('description').textContent = gift.description
        document.title = `UnEarthed - ${gift.name}`
    } else {
        const message = document.createElement('h2');
        message.textContent = 'No Gifts Available 😞';
        giftContent.appendChild(message);
    }
};


if (mainContent) {
    // We are on the main gifts page
    renderGifts();
} else if (giftContent) {
    // We are on a single gift page
    renderGift();
} else {
    // No known container → maybe show 404
    window.location.href = '../404.html';
}
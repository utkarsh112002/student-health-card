module.exports = {
    name: 'SmartHealthCoach',
    publisher: 'academian',
    cards: [{
        type: 'SmartHealthCoachCard',
        source: './src/cards/SmartHealthCoachCard',
        title: 'SmartHealthCoach Card',
        displayCardType: 'SmartHealthCoach Card',
        description: 'This is an introductory card to the Ellucian Experience SDK',
        pageRoute: {
            route: '/',
            excludeClickSelectors: ['a']
        }
    }],
    page: {
        source: './src/page/router.jsx'
    }
};
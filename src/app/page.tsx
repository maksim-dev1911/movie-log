import React from 'react';

const Home = () => {
    return (
        <div>
            <h1 className="text-3xl font-bold mb-2">Popular movies</h1>
            <p className="text-muted-foreground">Тут буде список популярних фільмів.</p>
        </div>
    );
};

export default React.memo(Home);

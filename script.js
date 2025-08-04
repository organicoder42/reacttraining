//This is a const arrow function component and it is not hoisted which means it cannot be called before it is defined
const HelloWorld = () => {
    return <h1>Hello Chris/h1>;
};

//This is a const arrow function component and it is not hoisted which means it cannot be called before it is defined
const Article = () => {
    return (
        <>
            <div>
                <p>This is a paragraph in an article component</p>
                <p>And here is another paragraph</p>
                <p>But I can also add a date</p>
                {new Date().toDateString()}
                <br />
                <br />
                {2 + 5} is seven in words
                <br />
                <ul>
                    <li>This is a list item</li>
                    <li>This is another list item</li>
                    <li>This is a third list item</li>
                </ul>
                <img 
                src="https://picsum.photos/200/300" 
                alt="Random image"
                style={{ display: 'block', margin: '0 auto' }}
                />
                <a href="https://www.google.com">Google</a>
            </div>
        </>
    );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <>
        <HelloWorld />
        <Article /> 
    </>
);



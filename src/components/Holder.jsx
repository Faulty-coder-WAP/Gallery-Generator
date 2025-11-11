const Holder = (props) => {
    return (
        <>
            <div className="card">
                <a href={props.ref} target="_blank" >
                    <img src={props.url} alt="" />
                </a>
                <h3>{props.author}</h3>
            </div>
        </>
    )
}

export default Holder

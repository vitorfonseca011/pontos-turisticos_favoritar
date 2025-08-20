import React, { useState } from 'react';
import "./likes.css"
import estrelaImg from "../../assets/estrela.png"
import favoritarImg from "../../assets/R.png"

function Like() {
    const [like, setLike] = useState(false);
    const [numerosLikes, setNumerosLikes] = useState(50)

    const darLike = () => {
        if(like) {
            setNumerosLikes(numerosLikes - 1)
            setLike(false)
        } else {
            setNumerosLikes(numerosLikes + 1)
            setLike(true)
        }
    };

    return (
        <>
            <button className='like-bnt' onClick={darLike}>
                <img  className="like-img" src={like ?  favoritarImg : estrelaImg } alt="" />
                <p>{numerosLikes}</p>
            </button>
        </>
    )
}

export default Like;
import styles from '../css/CardSuperHeroe.module.css'

const CardSuperHeroe = ({ index, name, lastName, email, password, confirm_password, listSuperHeroe, setListSuperHeroe }) => {

    const deleteHero = () => {
    const updatedList = listSuperHeroe.filter((p, i) => i !== index);
    setListSuperHeroe(updatedList);
    };

    return (
        <div className={styles.cardHero}>
        <h5 className={styles.title}>{name} {lastName}</h5>
        <div className={styles.details}>
            <p><strong>Email:</strong> {email}</p>
            <p><strong>Password:</strong> {password}</p>
            <p><strong>Confirm Password:</strong> {confirm_password}</p>
        </div>
        <button className={styles.btnDelete} onClick={deleteHero}>
            Remove Hero
        </button>
        </div>
    );
    };


export default CardSuperHeroe;

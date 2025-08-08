function Car(props) {
    return (
        <div className={`car-${props.label}`}> 차 모델 : {props.name}
             <br /> 색상 </div>
    )
}
export default Car
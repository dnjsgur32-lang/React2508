import Button from "./Button"
import './css/style.css'
function ConfirmDialog(props) {
    return (
        <div>
            <p>내용을 확인하셨으면 확인 버튼을 눌러주세요.</p>
            <Button color="green" children="test">확인</Button><br />
<hr />
            <Button color="red" children="test">취소</Button><br />
<hr />
            <Button color="orange" children="test">결과</Button><br />
        </div>
    )
}

export default ConfirmDialog

export default function CustomInput({ icon, placeholder, borderColor, hasBorder, action, fieldValue }) {

  return (
    <div style={{ borderColor: borderColor }} className={hasBorder ? "custom-input-wrapper has-border" : "custom-input-wrapper"}>
      <img src={icon} alt="Custom input icon" />
      <input onChange={(e) => action(fieldValue, e.target.value)} className="custom-input" placeholder={placeholder} type="text" />
    </div>
  )
}

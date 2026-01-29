
export default function ConfirmPrintessProduct({ setCustomerApproved, customerApproved, approvalError, setApprovalError }) {

  const approveTerms = () => {
    setCustomerApproved(!customerApproved)
    setApprovalError(false)
  }

  return (
      <div className="confirm-printess-product">
        <h3>
          Du har skapat egna produkter.
        </h3>
        <h3>
        Genom att ladda upp dina filer bekräftar du att du har rätt att använda samtliga bilder och det material du har laddat upp.
        </h3>
        <h3>
          Du garanterar också att stavningen på all text i dina uppladdade filer är korrekt och att du personligen ansvarar för eventuella felskrivningar.
        </h3>
        {approvalError && 
          <p className="error">
            Bocka i kryssrutan eller korrigera/ta bort din Skapa själv produkt för att gå vidare till kassan.
          </p>
        }
        <div className="input-wrapper">
          <input type="checkbox" onChange={() => approveTerms()} />
          <p>
            Jag godkänner
          </p>
        </div>
      </div>
  )
}

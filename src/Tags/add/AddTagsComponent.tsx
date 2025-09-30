import { IInputTags } from "../../Interfaces/ITags";

const AddTagsComponent = ({ values, onChange, onEnterChange, onSubmit }: IInputTags) => {
  return (
    <div className="AddContainer">
      <div>Please input tags:</div>
      <div className="InputWrapper">
        <input
          className="InputContainer"
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              onEnterChange();
            }
          }}
          onChange={onChange}
          value={values}
          placeholder="Please Input Tags Here"
        />
        <div>
          <button onClick={onSubmit}>Submit</button>
        </div>
      </div>
    </div>
  );
};

export default AddTagsComponent;

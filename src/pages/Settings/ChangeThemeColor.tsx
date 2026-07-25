import { ColorPicker, useColor } from "react-color-palette";
import "react-color-palette/css";
import { useAppDispatch, useAppSelector } from "../../redux/store";
import { colorchange } from "../../redux/ColorChange";

const ChangeThemeColor = () => {

  const dispatch = useAppDispatch();

  const [color, setColor] = useColor("#1C352D");

  const handleColorChange = (newColor:any) => {
    setColor(newColor);
    dispatch(colorchange(newColor.hex)); // send color to redux
  };

  return (
    <ColorPicker 
      color={color} 
      onChange={handleColorChange} 
    />
  );
};

export default ChangeThemeColor;
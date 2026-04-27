import Feather from "react-native-vector-icons/Feather";

 export const icons = {
  Home: (props: any) => <Feather name="home" size={23} {...props} />,
  Like: (props: any) => <Feather name="heart" size={23} {...props} />,
  Cart: (props: any) => <Feather name="shopping-cart" size={23} {...props} />,
  Account: (props: any) => <Feather name="user" size={23} {...props} />,
};
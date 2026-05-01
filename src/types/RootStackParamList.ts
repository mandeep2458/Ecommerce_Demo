import { ProductItem } from "../models/Product";

export type RootStackParamList = {
  Login:undefined;
  Drawer:undefined;
  MainTabs:undefined;
  Home: undefined;
  ProductDetails: { productItem: ProductItem };
  Cart:undefined;
  
};
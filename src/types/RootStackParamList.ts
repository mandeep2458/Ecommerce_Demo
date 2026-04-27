import { ProductItem } from "../models/Product";

export type RootStackParamList = {
  MainTabs:undefined;
  Home: undefined;
  ProductDetails: { productItem: ProductItem };
  CartScreen:undefined
};
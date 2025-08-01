export interface IProducts {
  id: string;
  gender?: "women" | "men";
  title: string;
  category: string;
  description: string;
  image: string;
  imageCloth: string;
  price: number;
}

export interface IEverworldItem {
  id: string;
  title: string;
  image: string;
}

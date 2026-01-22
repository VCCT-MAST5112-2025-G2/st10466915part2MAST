import React, { createContext, useContext, useState } from "react";
import { ImageSourcePropType } from "react-native";

// Menu item types
export type CourseType = "Starters" | "Mains" | "Desserts";

export type MenuItem = {
  id: string;
  dishName: string;
  description: string;
  course: CourseType;
  price: number;
  image?: ImageSourcePropType;
};

type MenuContextType = {
  menuItems: MenuItem[];
  addMenuItem: (item: Omit<MenuItem, "id">) => void;
  removeMenuItem: (id: string) => void;
};

const MenuContext = createContext<MenuContextType | undefined>(undefined);

// Initial menu items
const initialMenu: MenuItem[] = [
  {
    id: "1",
    dishName: "Caprese Salad",
    description: "Fresh mozzarella, tomatoes, and basil drizzled with balsamic glaze.",
    course: "Starters",
    price: 8.5,
    image: require("../../assets/images/starters/capre.jpg"),
  },
  {
    id: "2",
    dishName: "Bruschetta",
    description: "Toasted bread topped with diced tomatoes, garlic, olive oil, and basil.",
    course: "Starters",
    price: 7,
    image: require("../../assets/images/starters/brush.jpg"),
  },
  { id: "3", dishName: "Garlic Prawns", description: "Sautéed prawns in garlic butter sauce served with a lemon wedge.", course: "Starters", price: 9.5, image: require("../../assets/images/mains/prawns.jpg"), },
  {
    id: "4",
    dishName: "Grilled Salmon",
    description: "Perfectly grilled salmon with roasted vegetables and lemon butter sauce.",
    course: "Mains",
    price: 18,
    image: require("../../assets/images/mains/sam.jpg"),
  },
  { id: "5", dishName: "Beef Lasagna", description: "Classic layered lasagna with rich meat sauce and creamy béchamel.", course: "Mains", price: 15.5, image: require("../../assets/images/mains/las.jpg"), },
  { id: "6", dishName: "Chicken Alfredo Pasta", description: "Creamy Alfredo sauce tossed with fettuccine and grilled chicken breast.", course: "Mains", price: 16, image: require("../../assets/images/mains/alfre.jpg"), },
  { id: "7", dishName: "Tiramisu", description: "Classic Italian dessert with espresso-soaked ladyfingers and mascarpone cream.", course: "Desserts", price: 6.5, image: require("../../assets/images/desserts/tira.jpg"), },
  {
    id: "8",
    dishName: "Chocolate Lava Cake",
    description: "Warm chocolate cake with a gooey molten center.",
    course: "Desserts",
    price: 7,
    image: require("../../assets/images/desserts/lava.jpg"),
  },
 
];

export const MenuProvider = ({ children }: { children: React.ReactNode }) => {
  const [menuItems, setMenuItems] = useState<MenuItem[]>(initialMenu);

  const addMenuItem = (item: Omit<MenuItem, "id">) => {
    setMenuItems((prev) => [...prev, { ...item, id: Date.now().toString() }]);
  };

  const removeMenuItem = (id: string) => {
    setMenuItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <MenuContext.Provider value={{ menuItems, addMenuItem, removeMenuItem }}>
      {children}
    </MenuContext.Provider>
  );
};

export const useMenu = () => {
  const context = useContext(MenuContext);
  if (!context) throw new Error("useMenu must be used within MenuProvider");
  return context;
};









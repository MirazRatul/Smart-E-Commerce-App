import { createStackNavigator } from "@react-navigation/stack";
import { AuthStack } from "./AuthStack";
import { Tabs } from "./BottomTabs";
import { AppColors } from "../styles/colors";
import CheckOutScreen from "../screens/cart/CheckOutScreen";
import MyOrderScreen from "../screens/orders/MyOrderScreen";
import { useEffect, useState } from "react";
import SplashScreen from "../screens/Splash/SplashScreen";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../config/firebase";

const Stack = createStackNavigator();

export const MainStack = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    onAuthStateChanged(auth, (userDataFromFirebase) => {
      if (userDataFromFirebase) {
        console.log("User Is Signed In");
        console.log(userDataFromFirebase);
        setIsLoading(false);
        setUserData(userDataFromFirebase);
      } else {
        console.log("User Is Signed Out");
        console.log(userDataFromFirebase)
        setIsLoading(false);
      }
    });
  }, []);

  if (isLoading) {
    return;
  }

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        cardStyle: {
          backgroundColor: AppColors.white,
        },
      }}
      initialRouteName={userData ? "BottomTabs" : "AuthStack"}
    >
      <Stack.Screen name="AuthStack" component={AuthStack} />
      <Stack.Screen name="BottomTabs" component={Tabs} />
      <Stack.Screen name="checkout" component={CheckOutScreen} />
      <Stack.Screen name="MyOrders" component={MyOrderScreen} />
    </Stack.Navigator>
  );
};

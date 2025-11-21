import { createStackNavigator } from "@react-navigation/stack";
import { AuthStack } from "./AuthStack";
import { Tabs } from "./BottomTabs";
import { AppColors } from "../styles/colors";
import CheckOutScreen from "../screens/cart/CheckOutScreen";
import MyOrderScreen from "../screens/orders/MyOrderScreen";
const Stack = createStackNavigator();

export const MainStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        cardStyle: {
          backgroundColor: AppColors.white,
        },
      }}
    >
      <Stack.Screen name="AuthStack" component={AuthStack} />
      <Stack.Screen name="BottomTabs" component={Tabs} />
      <Stack.Screen name="checkout" component={CheckOutScreen}/>
      <Stack.Screen name="MyOrders" component={MyOrderScreen}/>
    </Stack.Navigator>
  );
};

import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import CartScreen from "../screens/cart/CartScreen";
import HomeScreen from "../screens/home/HomeScreen";
import ProfileScreen from "../screens/profile/ProfileScreen";
import { AppColors } from "../styles/colors";
import { scale as s, vs } from "react-native-size-matters";
import AntDesign from "@expo/vector-icons/AntDesign";
import EvilIcons from "@expo/vector-icons/EvilIcons";
import { Ionicons } from "@expo/vector-icons";

const Tab = createBottomTabNavigator();

export const Tabs = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: AppColors.primaryColor,
        tabBarStyle: {
          height: s(57), // adjust height manually
          paddingBottom: s(8), // reduce excessive bottom padding
          paddingTop: s(4),
        },
        tabBarLabelStyle: {
          marginTop: vs(4),
          fontSize: s(12),
        },
      }}
    >
      <Tab.Screen
        name="home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ color, size }) => {
            return <Ionicons name="home" size={size} color={color}/>;
          },
          title: "Home",
        }}
      />
      <Tab.Screen
        options={{
          tabBarIcon: ({ color, size }) => {
            return <Ionicons name="cart" size={size} color={color}/>;
          },
          title: "Cart",
        }}
        name="cart"
        component={CartScreen}
      />
      <Tab.Screen
        options={{
          tabBarIcon: ({ color, size }) => {
            return <Ionicons name="person" size={size} color={color}/>;
          },
        }}
        name="profile"
        component={ProfileScreen}
      />
    </Tab.Navigator>
  );
};

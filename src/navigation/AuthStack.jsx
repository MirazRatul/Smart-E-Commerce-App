import { createStackNavigator } from "@react-navigation/stack";
import SignInScreen from "../screens/auth/SignInScreen";
import SignUpScreen from "../screens/auth/SignUpScreen";
import { AppColors } from "../styles/colors";

const stack = createStackNavigator();

export const AuthStack = () => {
  return (
    <stack.Navigator
      screenOptions={{
        headerShown: false,
        cardStyle: {
          backgroundColor: AppColors.white,
        },
      }}
    >
      <stack.Screen name="Login" component={SignInScreen} />
      <stack.Screen name="SignUp" component={SignUpScreen} />
    </stack.Navigator>
  );
};

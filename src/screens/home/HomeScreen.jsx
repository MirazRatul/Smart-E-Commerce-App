import { StyleSheet, Text, View, FlatList } from "react-native";
import HomeHeader from "../../components/headers/HomeHeader";
import { fonts } from "../../styles/fonts";
import ProductCard from "../../components/cards/ProductCard";
import { AppColors } from "../../styles/colors";
import { useNavigation } from "@react-navigation/native";
import { scale as s, vs } from "react-native-size-matters";
import { useDispatch } from "react-redux";
import { addItemToCart } from "../../store/reducers/CartSlice";
import { getProductsData } from "../../config/dataServices";
import { useEffect, useState } from "react";
import { showMessage } from "react-native-flash-message";
import { useTranslation } from "react-i18next";

const HomeScreen = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const { t } = useTranslation();

  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    const data = await getProductsData();
    console.log(data);
    setProducts(data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <View style={styles.container}>
      <HomeHeader />
      <FlatList
        data={products}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => {
          return (
            <ProductCard
              title={item.title}
              price={item.price}
              imageURL={item.imageURL}
              onAddToCartPress={() => {
                dispatch(addItemToCart(item)),
                showMessage({
                  type: 'success',
                  message: t("Item_Added_To_Cart")
                });
              }}
            />
          );
        }}
        numColumns={2}
        columnWrapperStyle={{
          justifyContent: "space-between",
          marginBottom: vs(10),
          paddingTop: vs(10),
        }}
        contentContainerStyle={{
          paddingHorizontal: s(10),
        }}
      />
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.white,
  },
});

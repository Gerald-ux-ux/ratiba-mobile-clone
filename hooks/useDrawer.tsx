import { DrawerActions, useNavigation } from "@react-navigation/native";

export function useDrawer() {
  const navigation = useNavigation();
  const openDrawer = () => {
    navigation.dispatch(DrawerActions.openDrawer());
  };

  return { openDrawer };
}

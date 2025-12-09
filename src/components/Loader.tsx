//<Loader fullScreen={false} animating={loading} />
//<Loader fullScreen={true} animating={loading2} />
import React from "react";
import { View, StyleSheet } from "react-native";
import { ActivityIndicator } from "react-native-paper";

interface LoaderProps {
  animating?: boolean;  
  size?: "small" | "large";
  fullScreen?: boolean;
}

const Loader: React.FC<LoaderProps> = ({
    animating = true,
    size = "large",
    fullScreen = false,
}) => {
    if (!animating) return null;

    if (fullScreen) {
        return (
            <View style={styles.fullScreenContainer}>
                <ActivityIndicator size={size} />
            </View>
        );
    }

    return  <ActivityIndicator animating={animating} size={size} />
}

const styles = StyleSheet.create({
  fullScreenContainer: {
    flex: 1,
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.3)", // slight blur background
    zIndex: 999,
  },
});

export default Loader;
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';
import LinearGradient from 'react-native-linear-gradient';

const drawerItems = []
//  [
//   { name: "homeTab", label: "Home", icon: "home-outline" },
//   { name: "aboutTab", label: "About", icon: "person-outline" },
//   { name: "cartTab", label: "Cart", icon: "cart-outline" },
// ];

const CustomDrawer = ({ state, navigation }) => {
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#001F3F', '#235463c4']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.halfMoon}
      >
        {/* ⭐ PROFILE HEADER */}
        <View style={styles.profileContainer}>
          <Image
            source={require('../../assets/me_noBack.png')}
            style={styles.profileImage}
          />
          <Text style={styles.profileName}>Temaniya Rajat</Text>
          <Text style={styles.profileNumber}>+91 ***** 43210</Text>
        </View>

        {/* Divider Line */}
        <View style={styles.separator} />

        <View style={styles.menuWrapper}>

          {drawerItems.map((item, index) => {
            const focused = state.index === index;

            return (
              <TouchableOpacity
                key={item.name}
                onPress={() => navigation.navigate(item.name)}
                style={[
                  styles.menuItem,
                  focused && styles.menuItemFocused
                ]}
              >
                <Ionicons
                  name={item.icon}
                  size={24}
                  color={focused ? '#4FC3F7' : '#fff'}
                />
                <Text style={[styles.menuText, focused && styles.menuTextFocused]}>
                  {item.label}
                </Text>
              </TouchableOpacity>
            );
          })}

        </View>
        {/* ⭐ LOGOUT BUTTON */}
        <TouchableOpacity style={styles.logoutButton} onPress={() => { }}>
          <Ionicons name="log-out-outline" size={22} color="#FF6767" />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
        {/* ⭐ ROTATED APP VERSION */}
        <Text style={styles.versionText}>v - 1.0.0</Text>
      </LinearGradient>

    </View>
  );
}

export default CustomDrawer;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  // 🌙 HALF MOON PANEL
  halfMoon: {
    flex: 1,
    borderTopRightRadius: 200,
    borderBottomRightRadius: 200,
    paddingVertical: 40,
    paddingHorizontal: 20,
    justifyContent: "center", // vertically center items
  },

  // ⭐ Profile Header
  profileContainer: {
    alignItems: "center",
    marginBottom: 20,
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 2,
    borderColor: "#4FC3F7",
  },
  profileName: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
    marginTop: 10,
  },
  profileNumber: {
    color: "#9EB3C2",
    fontSize: 14,
    marginTop: 4,
  },

  // Divider Line
  separator: {
    height: 1,
    backgroundColor: "rgba(255,255,255,0.2)",
    marginVertical: 15,
  },

  menuWrapper: {
    justifyContent: "center",
  },

  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 10,
    marginBottom: 12,
    borderRadius: 12,
  },

  menuItemFocused: {
    backgroundColor: "rgba(255,255,255,0.15)",
  },

  menuText: {
    color: "#fff",
    fontSize: 16,
    marginLeft: 12,
  },

  menuTextFocused: {
    fontWeight: "bold",
    color: "#4FC3F7",
  },
  // ⭐ LOGOUT BUTTON
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 14,
  },
  logoutText: {
    marginLeft: 10,
    fontSize: 16,
    color: "#fff",
    fontWeight: "600",
  },
  // ⭐ ROTATED APP VERSION
  versionText: {
    position: "absolute",
    bottom: 33,           // right above the curved radius
    right: 80,           // push slightly outside for style
    transform: [{ rotate: "-30deg" }],
    color: "#9EB3C2",
    fontSize: 14,
    fontWeight: "600",
  },

});

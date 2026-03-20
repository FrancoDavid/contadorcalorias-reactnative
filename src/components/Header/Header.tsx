import { useNavigation } from "@react-navigation/native";
import { Button } from "@rneui/themed";
import React, { useMemo } from "react";
import { StyleSheet, View, Text, Image } from "react-native";

import { IconBack } from "../Icon/Icon";

const staticInfoUser = {
  name: "Link",
  avatar:
    "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/135bfa79-b0f9-4ca9-95ba-b81f8f61c8ab/dhsxvbo-55be135b-4d19-406a-a79f-34e7c7840272.png/v1/fill/w_1280,h_1280/toon_link_in_my_avatar_style_by_bluetoad_10_dhsxvbo-fullview.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9MTI4MCIsInBhdGgiOiIvZi8xMzViZmE3OS1iMGY5LTRjYTktOTViYS1iODFmOGY2MWM4YWIvZGhzeHZiby01NWJlMTM1Yi00ZDE5LTQwNmEtYTc5Zi0zNGU3Yzc4NDAyNzIucG5nIiwid2lkdGgiOiI8PTEyODAifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uub3BlcmF0aW9ucyJdfQ.s3OHmq1p5AR_N_yE-YoRLOTmpj03TbnPohMY3BvjU1Q",
};

const Header = () => {
  const { canGoBack, goBack } = useNavigation();

  const handleBackPress = () => {
    goBack();
  };

  return (
    <View style={styles.container}>
      {canGoBack() && (
        <View>
          <Button size="sm" type="clear" onPress={handleBackPress}>
            <IconBack color="black" />
          </Button>
        </View>
      )}
      <View style={styles.contentLeft}>
        <Text style={styles.title}>Hello {staticInfoUser.name}</Text>
        <Text style={styles.subtitle}>Welcome back to your goal</Text>
      </View>
      <View style={styles.contentRigth}>
        <Image source={{ uri: staticInfoUser.avatar }} style={styles.avatar} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
  },
  contentLeft: {
    flex: 1,
    justifyContent: "center",
  },
  contentRigth: {
    flex: 1,
    justifyContent: "center",
    alignItems: "flex-end",
  },
  title: {
    fontSize: 14,
    fontWeight: "bold",
  },
  subtitle: {
    fontSize: 12,
    color: "grey",
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 24,
  },
});

export default Header;

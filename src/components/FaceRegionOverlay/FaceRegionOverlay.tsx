import { View, TouchableOpacity } from "react-native";
import { RegionView, FaceRegion } from "@/types/analysis";
import { styles } from "./FaceRegionOverlay.styles";

interface Props {
  regions: RegionView[];
  onSelect: (r: RegionView) => void;
}

/** ✅ 부위별 고정 컬러 */
const REGION_COLOR: Record<FaceRegion, string> = {
  forehead: "#4FC3F7",    // 이마
  leftEye: "#BA68C8",     // 눈가
  rightEye: "#BA68C8",
  leftCheek: "#81C784",  // 볼
  rightCheek: "#81C784",
  lip: "#FFB74D",        // 입술
};

/** ✅ 부위별 조건 필터링 (UI 전용 로직) */
function filterConditionsByRegion(
  region: FaceRegion,
  regionView: RegionView
): RegionView {
  switch (region) {
    case "leftEye":
    case "rightEye":
      // 👁 눈가 → 주름만
      return {
        ...regionView,
        conditions: regionView.conditions.filter(
          (c) => c.type === "PIGMENTATION"
        ),
      };

    case "lip":
      // 👄 입술 → 수분 + 탄력만
      return {
        ...regionView,
        conditions: regionView.conditions.filter(
          (c) =>
            c.type === "MOISTURE" || c.type === "ELASTICITY"
        ),
      };

    default:
      // 😌 이마 / 볼 → 그대로
      return regionView;
  }
}

export default function FaceRegionOverlay({ regions, onSelect }: Props) {
  const map = Object.fromEntries(regions.map((r) => [r.region, r]));

  function render(regionKey: FaceRegion, style: any) {
    const region = map[regionKey];
    if (!region) return null;

    const color = REGION_COLOR[regionKey];

    return (
      <TouchableOpacity
        key={regionKey}
        activeOpacity={0.85}
        onPress={() =>
          onSelect(filterConditionsByRegion(regionKey, region))
        }
        style={[
          style,
          {
            borderColor: color,
            backgroundColor: color + "33", // 기존 opacity 유지
          },
        ]}
      />
    );
  }

  return (
    <View style={styles.container}>
      {render("forehead", styles.forehead)}
      {render("leftEye", styles.leftEye)}
      {render("rightEye", styles.rightEye)}
      {render("leftCheek", styles.leftCheek)}
      {render("rightCheek", styles.rightCheek)}
      {render("lip", styles.lip)}
    </View>
  );
}

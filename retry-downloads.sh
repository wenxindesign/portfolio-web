#!/bin/bash
# 重新下载失败的文件（添加浏览器 headers）
DIR="public/images"
UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
REF="https://wenxin.webflow.io/"

download() {
  local url="$1"
  local out="$2"
  curl -sL -H "User-Agent: $UA" -H "Referer: $REF" -H "Accept: image/*,*/*" "$url" -o "$out"
  local type=$(file -b "$out" | head -c 10)
  if [[ "$type" == *"XML"* ]] || [[ "$type" == *"HTML"* ]] || [[ "$type" == *"ASCII"* ]]; then
    echo "  ✗ FAILED: $out"
    return 1
  else
    local size=$(du -h "$out" | cut -f1)
    echo "  ✓ $out ($size)"
    return 0
  fi
}

echo "🔄 重新下载失败的文件..."

# Home
echo ""
echo "📄 Home..."
download "https://cdn.prod.website-files.com/650245367e797191b4000084/65d35ab805b0e2f2e3b5ccd5_DrayEasy.png" "$DIR/home/drayeasy-preview.png"

# About
echo ""
echo "📄 About..."
download "https://cdn.prod.website-files.com/650245367e797191b4000084/65d6c5bdd8faf70e8a5c65f4_4444.png" "$DIR/about/logo-sasaki.png"

# Sanctify
echo ""
echo "📄 Sanctify..."
download "https://cdn.prod.website-files.com/650245367e797191b4000084/656012899ac0b64e497934b0_Feature-3-Guided%20onboarding.png" "$DIR/sanctify/feature-3.png"
download "https://cdn.prod.website-files.com/650245367e797191b4000084/65d55bc2e07f3355e3a77cfd_Interview.gif" "$DIR/sanctify/interview.gif"
download "https://cdn.prod.website-files.com/650245367e797191b4000084/654c84ce8a6370830c58e320_Group%2015.png" "$DIR/sanctify/research-group.png"
download "https://cdn.prod.website-files.com/650245367e797191b4000084/654c875f11a71e0e46e23994_Group%2016.png" "$DIR/sanctify/ideation-group.png"
download "https://cdn.prod.website-files.com/650245367e797191b4000084/65d55ee68d89e1f00f2f33f2_IA.gif" "$DIR/sanctify/ia.gif"
download "https://cdn.prod.website-files.com/650245367e797191b4000084/65d5602c7e6e5fbc7dfead3f_Mid-Fi.gif" "$DIR/sanctify/mid-fi.gif"
download "https://cdn.prod.website-files.com/650245367e797191b4000084/654c99c42a5a366edcaa0d7a_Group%2019.png" "$DIR/sanctify/design-dev-group.png"
download "https://cdn.prod.website-files.com/650245367e797191b4000084/65d56310fee5e43220c6b88d_Solution-1.gif" "$DIR/sanctify/solution-1.gif"
download "https://cdn.prod.website-files.com/650245367e797191b4000084/65d5638bfee5e43220c6e0de_Solution-2.gif" "$DIR/sanctify/solution-2.gif"
download "https://cdn.prod.website-files.com/650245367e797191b4000084/65d563c600767ed8a608ed79_Solution-3.gif" "$DIR/sanctify/solution-3.gif"
download "https://cdn.prod.website-files.com/650245367e797191b4000084/654ca2f7d6e80efc0a3e3e5a_Group%2020.png" "$DIR/sanctify/branding.png"
download "https://cdn.prod.website-files.com/650245367e797191b4000084/654ca46d2a5a366edcac76c1_Group%2021.png" "$DIR/sanctify/visual-system.png"
download "https://cdn.prod.website-files.com/650245367e797191b4000084/654ca5f2f8fc34e64eb6e49b_Group%2022.png" "$DIR/sanctify/reflection.png"

# Opus Clip
echo ""
echo "📄 Opus Clip..."
download "https://cdn.prod.website-files.com/650245367e797191b4000084/66f7679a46bde8bdded95e0e_Hero.gif" "$DIR/opus-clip/hero.gif"
download "https://cdn.prod.website-files.com/650245367e797191b4000084/66f76dfc17c5f88e1e85fd2a_Solution%201.gif" "$DIR/opus-clip/solution-1.gif"
download "https://cdn.prod.website-files.com/650245367e797191b4000084/66f76e30c66efd936d80eaed_solution2.gif" "$DIR/opus-clip/solution-2.gif"
download "https://cdn.prod.website-files.com/650245367e797191b4000084/66f76e6ccb70bd89e8631428_Solution%203.gif" "$DIR/opus-clip/solution-3.gif"
download "https://cdn.prod.website-files.com/650245367e797191b4000084/66f76577cb70bd89e860b1c0_Frame%201707478703.png" "$DIR/opus-clip/frame-solution.png"
download "https://cdn.prod.website-files.com/650245367e797191b4000084/66f7658e9afe7e33065e6fb2_Frame%201707478830.png" "$DIR/opus-clip/frame-design.png"
download "https://cdn.prod.website-files.com/650245367e797191b4000084/66f765a5449d11aa0792ec39_Frame%201707478831.png" "$DIR/opus-clip/frame-final.png"

# DrayEasy
echo ""
echo "📄 DrayEasy..."
download "https://cdn.prod.website-files.com/650245367e797191b4000084/654308a494fbc6df3f8f46d2_External%20Critic.png" "$DIR/drayeasy/external-critic.png"
download "https://cdn.prod.website-files.com/650245367e797191b4000084/65430bf7e85e5e05e1a2d69f_Group%2013.png" "$DIR/drayeasy/group-13.png"
download "https://cdn.prod.website-files.com/650245367e797191b4000084/65430d04e85e5e05e1a302d1_Group%2014.png" "$DIR/drayeasy/group-14.png"

echo ""
echo "========================================="
echo "检查结果："
FAILED=0
for f in $(find "$DIR" -type f \( -name "*.gif" -o -name "*.png" -o -name "*.jpg" -o -name "*.jpeg" \)); do
  type=$(file -b "$f" | head -c 20)
  if [[ "$type" == *"XML"* ]] || [[ "$type" == *"HTML"* ]] || [[ "$type" == *"ASCII"* ]]; then
    FAILED=$((FAILED+1))
  fi
done
TOTAL=$(find "$DIR" -type f \( -name "*.gif" -o -name "*.png" -o -name "*.jpg" -o -name "*.jpeg" \) | wc -l)
echo "总文件: $TOTAL"
echo "失败: $FAILED"
if [ $FAILED -eq 0 ]; then
  echo "✅ 全部下载成功！"
else
  echo "⚠️  还有 $FAILED 个文件需要手动下载"
fi

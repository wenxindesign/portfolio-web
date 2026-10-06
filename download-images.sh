#!/bin/bash
# ============================================
# 自动下载 Webflow 网站所有图片
# ============================================
# 运行方法: bash download-images.sh
# ============================================

DIR="public/images"
mkdir -p "$DIR"/{home,sanctify,opus-clip,drayeasy,about,play}

echo "🖼️  开始下载图片..."

# ========== 首页 (Home) ==========
echo ""
echo "📄 首页..."

# Logo/Nav
curl -sL "https://cdn.prod.website-files.com/650245367e797191b4000084/6535ba273268205b9ff5c481_name_03.png" -o "$DIR/logo.png"
echo "  ✓ logo.png"

# Avatar GIF (首页 hero 动画头像)
curl -sL "https://cdn.prod.website-files.com/650245367e797191b4000084/65d35b46fb14f4c7a48f3484_%E6%9C%AA%E6%A0%87%E9%A2%98-1.gif" -o "$DIR/home/avatar.gif"
echo "  ✓ home/avatar.gif"

# Red Dot Award Logo
curl -sL "https://cdn.prod.website-files.com/650245367e797191b4000084/655e92acf345c06374fc97bf_logo-red-dot-design-award.png" -o "$DIR/home/red-dot-award.png"
echo "  ✓ home/red-dot-award.png"

# iF Award Logo
curl -sL "https://cdn.prod.website-files.com/650245367e797191b4000084/655e92ac5e38059a6bce1d67_Screenshot_2022-03-08_at_10.13.29.png" -o "$DIR/home/if-award.png"
echo "  ✓ home/if-award.png"

# Arrow icon
curl -sL "https://cdn.prod.website-files.com/650245367e797191b4000084/653aed5c2f703abb4d2744c9_Arrow_2.png" -o "$DIR/home/arrow.png"
echo "  ✓ home/arrow.png"

# Sanctify preview (首页卡片)
curl -sL "https://cdn.prod.website-files.com/650245367e797191b4000084/65d35ab7990cbf61c3be80e2_Sanctify.png" -o "$DIR/home/sanctify-preview.png"
echo "  ✓ home/sanctify-preview.png"

# Opus Clip preview (首页卡片)
curl -sL "https://cdn.prod.website-files.com/650245367e797191b4000084/65d35ab89d71accd565c73fc_Opus.png" -o "$DIR/home/opus-preview.png"
echo "  ✓ home/opus-preview.png"

# DrayEasy preview (首页卡片)
curl -sL "https://cdn.prod.website-files.com/650245367e797191b4000084/65d35ab805b0e2f2e3b5ccd5_DrayEasy.png" -o "$DIR/home/drayeasy-preview.png"
echo "  ✓ home/drayeasy-preview.png"

# ========== Sanctify 项目 ==========
echo ""
echo "📄 Sanctify..."

# Hero display
curl -sL "https://cdn.prod.website-files.com/650245367e797191b4000084/654c4f76ea4ff5f9c0724bdb_Display.png" -o "$DIR/sanctify/hero.png"
echo "  ✓ sanctify/hero.png"

# Icons
curl -sL "https://cdn.prod.website-files.com/650245367e797191b4000084/6546b252f091335e7431d28e_UX_Icons_%E7%94%BB%E6%9D%BF%201.png" -o "$DIR/sanctify/icon-ux.png"
echo "  ✓ sanctify/icon-ux.png"

curl -sL "https://cdn.prod.website-files.com/650245367e797191b4000084/6546b252bb41482792fe7927_UX_Icons_%E7%94%BB%E6%9D%BF%201%20%E5%89%AF%E6%9C%AC.png" -o "$DIR/sanctify/icon-ux-2.png"
echo "  ✓ sanctify/icon-ux-2.png"

# Feature images
curl -sL "https://cdn.prod.website-files.com/650245367e797191b4000084/65d559d100767ed8a6055e4e_Feature-1-Obtaining%20the%20latest%20faith-based%20categories%20and%20sustainable%20stock%20information.png" -o "$DIR/sanctify/feature-1.png"
echo "  ✓ sanctify/feature-1.png"

curl -sL "https://cdn.prod.website-files.com/650245367e797191b4000084/65601289f6d27cab9f9aa719_Feature-2-Screening%20for%20MVP%20through%20FFV%20scorecard.png" -o "$DIR/sanctify/feature-2.png"
echo "  ✓ sanctify/feature-2.png"

curl -sL "https://cdn.prod.website-files.com/650245367e797191b4000084/656012899ac0b64e497934b0_Feature-3-Guided%20onboarding.png" -o "$DIR/sanctify/feature-3.png"
echo "  ✓ sanctify/feature-3.png"

# Research & process GIFs and images
curl -sL "https://cdn.prod.website-files.com/650245367e797191b4000084/65d55bc2e07f3355e3a77cfd_Interview.gif" -o "$DIR/sanctify/interview.gif"
echo "  ✓ sanctify/interview.gif (GIF动画)"

curl -sL "https://cdn.prod.website-files.com/650245367e797191b4000084/654c84ce8a6370830c58e320_Group%2015.png" -o "$DIR/sanctify/research-group.png"
echo "  ✓ sanctify/research-group.png"

curl -sL "https://cdn.prod.website-files.com/650245367e797191b4000084/654c875f11a71e0e46e23994_Group%2016.png" -o "$DIR/sanctify/ideation-group.png"
echo "  ✓ sanctify/ideation-group.png"

curl -sL "https://cdn.prod.website-files.com/650245367e797191b4000084/65d55ee68d89e1f00f2f33f2_IA.gif" -o "$DIR/sanctify/ia.gif"
echo "  ✓ sanctify/ia.gif (GIF动画)"

curl -sL "https://cdn.prod.website-files.com/650245367e797191b4000084/65d5602c7e6e5fbc7dfead3f_Mid-Fi.gif" -o "$DIR/sanctify/mid-fi.gif"
echo "  ✓ sanctify/mid-fi.gif (GIF动画)"

curl -sL "https://cdn.prod.website-files.com/650245367e797191b4000084/654c99c42a5a366edcaa0d7a_Group%2019.png" -o "$DIR/sanctify/design-dev-group.png"
echo "  ✓ sanctify/design-dev-group.png"

# Hi-fi / Solutions
curl -sL "https://cdn.prod.website-files.com/650245367e797191b4000084/65d56310fee5e43220c6b88d_Solution-1.gif" -o "$DIR/sanctify/solution-1.gif"
echo "  ✓ sanctify/solution-1.gif (GIF动画)"

curl -sL "https://cdn.prod.website-files.com/650245367e797191b4000084/65d5638bfee5e43220c6e0de_Solution-2.gif" -o "$DIR/sanctify/solution-2.gif"
echo "  ✓ sanctify/solution-2.gif (GIF动画)"

curl -sL "https://cdn.prod.website-files.com/650245367e797191b4000084/65d563c600767ed8a608ed79_Solution-3.gif" -o "$DIR/sanctify/solution-3.gif"
echo "  ✓ sanctify/solution-3.gif (GIF动画)"

# Branding & visual
curl -sL "https://cdn.prod.website-files.com/650245367e797191b4000084/654ca2f7d6e80efc0a3e3e5a_Group%2020.png" -o "$DIR/sanctify/branding.png"
echo "  ✓ sanctify/branding.png"

curl -sL "https://cdn.prod.website-files.com/650245367e797191b4000084/654ca46d2a5a366edcac76c1_Group%2021.png" -o "$DIR/sanctify/visual-system.png"
echo "  ✓ sanctify/visual-system.png"

curl -sL "https://cdn.prod.website-files.com/650245367e797191b4000084/654ca5f2f8fc34e64eb6e49b_Group%2022.png" -o "$DIR/sanctify/reflection.png"
echo "  ✓ sanctify/reflection.png"

# ========== Opus Clip 项目 ==========
echo ""
echo "📄 Opus Clip..."

curl -sL "https://cdn.prod.website-files.com/650245367e797191b4000084/66f7537d8efb70416deb1344_Overview.jpg" -o "$DIR/opus-clip/overview.jpg"
echo "  ✓ opus-clip/overview.jpg"

curl -sL "https://cdn.prod.website-files.com/650245367e797191b4000084/66f7549d449d11aa078f3ab9_Main%20Page_No%20Robot%201.jpg" -o "$DIR/opus-clip/main-page.jpg"
echo "  ✓ opus-clip/main-page.jpg"

curl -sL "https://cdn.prod.website-files.com/650245367e797191b4000084/66f7549dc66efd936d7cdcdb_Similar%20Creators.jpg" -o "$DIR/opus-clip/similar-creators.jpg"
echo "  ✓ opus-clip/similar-creators.jpg"

curl -sL "https://cdn.prod.website-files.com/650245367e797191b4000084/66f764edcb70bd89e85f5bb4_Competative%20Analysis-2.jpg" -o "$DIR/opus-clip/competitive-analysis.jpg"
echo "  ✓ opus-clip/competitive-analysis.jpg"

curl -sL "https://cdn.prod.website-files.com/650245367e797191b4000084/66f765269afe7e33065e2a2b_Frame%201707478701%201.png" -o "$DIR/opus-clip/frame-analysis.png"
echo "  ✓ opus-clip/frame-analysis.png"

curl -sL "https://cdn.prod.website-files.com/650245367e797191b4000084/66f76577cb70bd89e860b1c0_Frame%201707478703.png" -o "$DIR/opus-clip/frame-solution.png"
echo "  ✓ opus-clip/frame-solution.png"

curl -sL "https://cdn.prod.website-files.com/650245367e797191b4000084/66f7658e9afe7e33065e6fb2_Frame%201707478830.png" -o "$DIR/opus-clip/frame-design.png"
echo "  ✓ opus-clip/frame-design.png"

curl -sL "https://cdn.prod.website-files.com/650245367e797191b4000084/66f765a5449d11aa0792ec39_Frame%201707478831.png" -o "$DIR/opus-clip/frame-final.png"
echo "  ✓ opus-clip/frame-final.png"

curl -sL "https://cdn.prod.website-files.com/650245367e797191b4000084/66f7679a46bde8bdded95e0e_Hero.gif" -o "$DIR/opus-clip/hero.gif"
echo "  ✓ opus-clip/hero.gif (GIF动画)"

curl -sL "https://cdn.prod.website-files.com/650245367e797191b4000084/66f76dfc17c5f88e1e85fd2a_Solution%201.gif" -o "$DIR/opus-clip/solution-1.gif"
echo "  ✓ opus-clip/solution-1.gif (GIF动画)"

curl -sL "https://cdn.prod.website-files.com/650245367e797191b4000084/66f76e30c66efd936d80eaed_solution2.gif" -o "$DIR/opus-clip/solution-2.gif"
echo "  ✓ opus-clip/solution-2.gif (GIF动画)"

curl -sL "https://cdn.prod.website-files.com/650245367e797191b4000084/66f76e6ccb70bd89e8631428_Solution%203.gif" -o "$DIR/opus-clip/solution-3.gif"
echo "  ✓ opus-clip/solution-3.gif (GIF动画)"

# ========== DrayEasy 项目 ==========
echo ""
echo "📄 DrayEasy..."

curl -sL "https://cdn.prod.website-files.com/650245367e797191b4000084/6542e8df6e206da5c54d7e52_Display.png" -o "$DIR/drayeasy/hero.png"
echo "  ✓ drayeasy/hero.png"

curl -sL "https://cdn.prod.website-files.com/650245367e797191b4000084/650632bf5608b7584dabf329_DrayEasy-03.png" -o "$DIR/drayeasy/overview.png"
echo "  ✓ drayeasy/overview.png"

curl -sL "https://cdn.prod.website-files.com/650245367e797191b4000084/65063ee66bd3ead890295da9_DrayEasy-04.png" -o "$DIR/drayeasy/research.png"
echo "  ✓ drayeasy/research.png"

curl -sL "https://cdn.prod.website-files.com/650245367e797191b4000084/65063ee664ee640218ac1d33_DrayEasy-05.png" -o "$DIR/drayeasy/design-process.png"
echo "  ✓ drayeasy/design-process.png"

curl -sL "https://cdn.prod.website-files.com/650245367e797191b4000084/65063ee683c5a81ece2093aa_DrayEasy-06.png" -o "$DIR/drayeasy/solution.png"
echo "  ✓ drayeasy/solution.png"

curl -sL "https://cdn.prod.website-files.com/650245367e797191b4000084/6542e9540b42e2974ecf065f_Internal%20Critic.png" -o "$DIR/drayeasy/internal-critic.png"
echo "  ✓ drayeasy/internal-critic.png"

curl -sL "https://cdn.prod.website-files.com/650245367e797191b4000084/654308a494fbc6df3f8f46d2_External%20Critic.png" -o "$DIR/drayeasy/external-critic.png"
echo "  ✓ drayeasy/external-critic.png"

curl -sL "https://cdn.prod.website-files.com/650245367e797191b4000084/65430bf7e85e5e05e1a2d69f_Group%2013.png" -o "$DIR/drayeasy/group-13.png"
echo "  ✓ drayeasy/group-13.png"

curl -sL "https://cdn.prod.website-files.com/650245367e797191b4000084/65430d04e85e5e05e1a302d1_Group%2014.png" -o "$DIR/drayeasy/group-14.png"
echo "  ✓ drayeasy/group-14.png"

# ========== About 页面 ==========
echo ""
echo "📄 About..."

curl -sL "https://cdn.prod.website-files.com/650245367e797191b4000084/65109d62084d0dfd923cd5b9_7A3A71F1-0602-4D0F-9405-775A435ACBC7_1_105_c.jpeg" -o "$DIR/about/photo.jpeg"
echo "  ✓ about/photo.jpeg"

# Company logos
curl -sL "https://cdn.prod.website-files.com/650245367e797191b4000084/65d6c5bdc69f49041399576b_1111.png" -o "$DIR/about/logo-opus-clip.png"
echo "  ✓ about/logo-opus-clip.png"

curl -sL "https://cdn.prod.website-files.com/650245367e797191b4000084/65d6c5bd881400eb28ab9d2d_222.png" -o "$DIR/about/logo-drayeasy.png"
echo "  ✓ about/logo-drayeasy.png"

curl -sL "https://cdn.prod.website-files.com/650245367e797191b4000084/65d6c5bd37b79065abe5a99a_IWP_Logo-removebg-preview.png" -o "$DIR/about/logo-iwp.png"
echo "  ✓ about/logo-iwp.png"

curl -sL "https://cdn.prod.website-files.com/650245367e797191b4000084/65d6c5bdd8faf70e8a5c65f4_4444.png" -o "$DIR/about/logo-sasaki.png"
echo "  ✓ about/logo-sasaki.png"

curl -sL "https://cdn.prod.website-files.com/650245367e797191b4000084/65d6c5bd2623feecb8cbcfc9_3333.png" -o "$DIR/about/logo-risd.png"
echo "  ✓ about/logo-risd.png"

# ========== Play/Landscape 页面 ==========
echo ""
echo "📄 Play/Landscape..."

curl -sL "https://cdn.prod.website-files.com/650245367e797191b4000084/6510ea00a2dc726c973f5d44_Changchun%20JingLian_final%20presentation_%E9%A1%B5%E9%9D%A2_064.jpg" -o "$DIR/play/changchun.jpg"
echo "  ✓ play/changchun.jpg"

curl -sL "https://cdn.prod.website-files.com/650245367e797191b4000084/6510f0ff4d451fdc0a8eb26e_3.jpg" -o "$DIR/play/perception-1.jpg"
echo "  ✓ play/perception-1.jpg"

curl -sL "https://cdn.prod.website-files.com/650245367e797191b4000084/6510f0ff02d67e0ab80013a5_4.jpg" -o "$DIR/play/perception-2.jpg"
echo "  ✓ play/perception-2.jpg"

curl -sL "https://cdn.prod.website-files.com/650245367e797191b4000084/6510f48b02d67e0ab802d939_paint%20%E6%8B%B7%E8%B4%9D.jpg" -o "$DIR/play/chinese-landscape.jpg"
echo "  ✓ play/chinese-landscape.jpg"

echo ""
echo "✅ 全部下载完成！共下载图片到 public/images/ 目录"
echo ""
echo "📂 文件结构："
find "$DIR" -type f | sort | while read f; do
  size=$(du -h "$f" | cut -f1)
  echo "  $f ($size)"
done

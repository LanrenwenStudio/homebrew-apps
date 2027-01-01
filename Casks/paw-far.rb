cask "paw-far" do
  version "0.5.0"
  sha256 "aca504d72690c43f820656156fe7366f060926a984381f7a1311002e7959ca49"

  url "https://github.com/LanrenwenStudio/homebrew-apps/releases/download/paw-far-v#{version}/paw-far-#{version}.dmg"
  name "PawFar"
  desc "Tactile eye-rest paw companion for your Mac menu bar"
  homepage "https://pawfar.lanrenwen.com/"

  depends_on macos: :sonoma

  app "PawFar.app"
  binary "#{appdir}/PawFar.app/Contents/Helpers/pawfar"

  uninstall quit: "com.lanrenwen.pawfar"

  zap trash: [
    "~/Library/Preferences/com.lanrenwen.pawfar.plist",
  ]
end

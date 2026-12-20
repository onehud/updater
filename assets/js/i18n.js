// VI/EN switch shared by every page: a button pair in <header>, choice kept in localStorage ('onehud_lang').
// Pages stay written in Vietnamese; in English mode text nodes, a few attributes and confirm()/alert() are swapped
// through the table below, including text the page scripts write later (MutationObserver).
// A key with {} matches a whole string with a value in its place; the value is translated too.
(() => {
  const EN = {
    // shared
    'Trang chính': 'Home',
    'Version': 'Version',
    'Cập nhật firmware': 'Update firmware',
    'Cập nhật': 'Update',
    'Mua trên Shopee': 'Buy on Shopee',
    'Trình duyệt': 'Browser',
    'Trình duyệt chưa hỗ trợ Bluetooth': 'This browser does not support Bluetooth',
    'Cài Bluefy trên App Store': 'Get Bluefy on the App Store',
    'Sao chép link trang này': 'Copy this page link',
    'Android / máy tính:': 'Android / computer:',
    'Bộ proxy': 'Proxy',
    'Đã sao chép link.': 'Link copied.',
    'Không sao chép được. Hãy sao chép link từ thanh địa chỉ.': 'Could not copy. Copy the link from the address bar.',
    'Safari và Chrome trên iPhone, iPad không hỗ trợ Bluetooth web. Cài trình duyệt Bluefy (miễn phí) rồi mở trang này trong Bluefy.':
      'Safari and Chrome on iPhone and iPad do not support web Bluetooth. Install the free Bluefy browser and open this page in Bluefy.',
    'Hãy mở trang này bằng Chrome hoặc Edge trên Android hoặc máy tính.': 'Open this page in Chrome or Edge on Android or a computer.',
    'Hãy mở trang này bằng Chrome trên Android hoặc Chrome / Edge trên máy tính.': 'Open this page in Chrome on Android, or Chrome / Edge on a computer.',
    'Mất kết nối HUD': 'HUD disconnected',
    'Đã kết nối': 'Connected',
    'Chưa kết nối': 'Not connected',
    'Mất kết nối': 'Disconnected',
    'Lỗi: {}': 'Error: {}',

    // home
    'Cài đặt HUD': 'HUD settings',
    'Quét mã ngay': 'Scan now',
    '— nơi duy nhất nhận thông báo firmware mới và hỗ trợ trực tiếp từ OneHUD': '— the only place for new firmware news and direct support from OneHUD',
    'Chọn thiết bị': 'Choose your device',
    'Nhấn nút tương ứng với dòng HUD của bạn để cập nhật firmware qua Bluetooth, ngay trên điện thoại hoặc máy tính, không cần cáp.':
      'Tap the button for your HUD model to update its firmware over Bluetooth, right from your phone or computer, no cable needed.',
    'Cập nhật bộ proxy': 'Update the proxy',
    'Lấy địa chỉ MAC': 'Get MAC address',
    'Copy thông tin thiết bị': 'Copy device info',
    'Gửi': 'Send',
    'Hướng dẫn sử dụng': 'How to use',
    'Bật HUD': 'Turn on the HUD',
    'Bật HUD, ngắt kết nối hoặc đóng app VietMap. Dùng Chrome/Edge (Android, máy tính) hoặc Bluefy (iPhone)':
      'Turn on the HUD, then disconnect or close the VietMap app. Use Chrome/Edge (Android, computer) or Bluefy (iPhone)',
    'Nhấn "Cập nhật firmware", rồi "Kết nối HUD" và chọn HUD trong danh sách': 'Tap "Update firmware", then "Connect HUD" and pick the HUD in the list',
    'Hoàn tất': 'Done',
    'Đứng gần HUD tới khi xong, HUD tự khởi động lại với firmware mới': 'Stay near the HUD until it finishes; it restarts with the new firmware',
    'Cài đặt Driver': 'Install drivers',
    'Lưu ý:': 'Note:',
    'Chỉ cần khi lấy địa chỉ MAC qua cáp USB. Nếu không thấy thiết bị USB Serial trong danh sách, cần cài driver:':
      'Only needed to read the MAC address over a USB cable. If no USB Serial device shows in the list, install a driver:',
    'Nhập email của bạn...': 'Enter your email...',
    'Đã gửi thông tin thành công!': 'Sent successfully!',
    'Gửi thất bại, kiểm tra kết nối mạng.': 'Sending failed, check your network connection.',
    'Đã copy!': 'Copied!',
    'Trình duyệt không hỗ trợ Web Serial. Dùng Chrome hoặc Edge.': 'This browser does not support Web Serial. Use Chrome or Edge.',
    'Đang đọc...': 'Reading...',
    'Không đọc được MAC address.': 'Could not read the MAC address.',

    // product pages
    'Cập nhật firmware mới nhất cho OneHUD Plus hoặc Colorful qua Bluetooth, ngay trên điện thoại hoặc máy tính, không cần cáp.':
      'Get the latest firmware for OneHUD Plus or Colorful over Bluetooth, right from your phone or computer, no cable needed.',
    'Cập nhật firmware mới nhất cho OneHUD Pro (bản ESP32 và ESP32-S3) qua Bluetooth, ngay trên điện thoại hoặc máy tính, không cần cáp.':
      'Get the latest firmware for OneHUD Pro (ESP32 and ESP32-S3 versions) over Bluetooth, right from your phone or computer, no cable needed.',
    'Cập nhật firmware mới nhất cho OneHUD Max qua Bluetooth, ngay trên điện thoại hoặc máy tính, không cần cáp.':
      'Get the latest firmware for OneHUD Max over Bluetooth, right from your phone or computer, no cable needed.',
    '{} Firmware Update - Source code không public. Đừng hỏi.': '{} Firmware Update - Source code is not public. Please do not ask.',

    // ota / ota2
    'Cập nhật firmware · OneHUD': 'Update firmware · OneHUD',
    'Cập nhật firmware · OneHUD · Preview': 'Update firmware · OneHUD · Preview',
    'Đang thử nghiệm': 'Preview build',
    'Mở Bluefy, dán link vào thanh địa chỉ rồi làm lại các bước.': 'Open Bluefy, paste the link into the address bar, then repeat the steps.',
    '1 · Firmware': '1 · Firmware',
    'Tự chọn theo loại HUD': 'Picked for your HUD',
    'Trang tự tải firmware mới nhất sau khi kết nối': 'The page downloads the latest firmware once connected',
    'Chọn file firmware': 'Choose firmware file',
    'HUD đang ở chế độ cập nhật nên không tự nhận ra loại HUD. Chọn loại HUD của bạn:':
      'The HUD is in update mode, so its model cannot be detected. Choose your HUD:',
    '2 · Cập nhật': '2 · Update',
    'Bật HUD, để HUD ở chế độ Bluetooth.': 'Turn on the HUD and leave it in Bluetooth mode.',
    'Ngắt kết nối hoặc đóng app VietMap: HUD chỉ nhận một kết nối mỗi lần.': 'Disconnect or close the VietMap app: the HUD accepts one connection at a time.',
    'Nhấn kết nối, chọn VIETMAP_HUD (hoặc OneHUD-… nếu HUD đang ở chế độ cập nhật).': 'Tap connect and pick VIETMAP_HUD (or OneHUD-… if the HUD is in update mode).',
    'Giữ màn hình điện thoại sáng và đứng gần HUD tới khi xong.': 'Keep your phone screen on and stay near the HUD until it finishes.',
    'Kết nối HUD': 'Connect HUD',
    'Thử lại': 'Try again',
    'VIETMAP_HUD hoặc OneHUD-…': 'VIETMAP_HUD or OneHUD-…',
    'Không vào được chế độ cập nhật? Nạp bằng cáp USB': 'Cannot enter update mode? Flash over USB cable',
    'Firmware trên HUD là bản cũ, chưa cập nhật qua Bluetooth được (HUD chưa bị thay đổi). Nạp một lần bằng cáp USB trên máy tính (Chrome hoặc Edge), sau đó cập nhật qua Bluetooth như bình thường.':
      'The HUD runs old firmware that cannot update over Bluetooth (the HUD was not changed). Flash it once over a USB cable on a computer (Chrome or Edge), then update over Bluetooth as usual.',
    'Chọn loại HUD của bạn để nạp:': 'Choose your HUD to flash:',
    'Nạp bằng cáp USB (một lần)': 'Flash over USB cable (once)',
    'Thoát chế độ cập nhật': 'Leave update mode',
    'Đang cập nhật mà mất kết nối thì HUD vẫn ở chế độ cập nhật, chỉ cần thử lại.': 'If the connection drops during an update, the HUD stays in update mode; just try again.',
    'file firmware không hợp lệ': 'invalid firmware file',
    'file firmware quá lớn': 'firmware file too large',
    'HUD đang bận': 'HUD is busy',
    'truyền dữ liệu bị lỗi': 'data transfer error',
    'chưa nhận đủ dữ liệu': 'data incomplete',
    'file firmware bị hỏng': 'firmware file is corrupt',
    'HUD ghi firmware bị lỗi': 'HUD failed to write the firmware',
    'file firmware không hợp lệ cho hud': 'firmware file not valid for this HUD',
    'File firmware không hợp lệ cho HUD': 'Firmware file not valid for this HUD',
    'File firmware bị hỏng.': 'The firmware file is corrupt.',
    '{}, trạng thái {}, đã nhận {} B': '{}, state {}, received {} B',
    'Đang kết nối…': 'Connecting…',
    'Đang tải firmware…': 'Downloading firmware…',
    'Chưa tải được danh sách firmware (firmware/ota.json). Kiểm tra mạng rồi thử lại.': 'Could not load the firmware list (firmware/ota.json). Check your network and try again.',
    'Chưa tải được danh sách firmware (firmware/preview/ota.json). Kiểm tra mạng rồi thử lại.': 'Could not load the firmware list (firmware/preview/ota.json). Check your network and try again.',
    'Chưa có bản cập nhật cho {}.': 'No update for {} yet.',
    'Chưa tải được firmware v{} cho {} (firmware/{}). Kiểm tra mạng rồi thử lại.': 'Could not download firmware v{} for {} (firmware/{}). Check your network and try again.',
    'File firmware v{} tải về bị hỏng hoặc trang đang được cập nhật. Thử lại sau ít phút.': 'Downloaded firmware v{} is corrupt or the site is being updated. Try again in a few minutes.',
    'Không dùng được file này': 'This file cannot be used',
    'Mất kết nối — bấm Kết nối HUD lại': 'Disconnected — tap Connect HUD again',
    'Chọn file firmware .bin, tải lên bắt đầu ngay': 'Choose a .bin firmware file; the upload starts right away',
    'Đã kết nối chế độ cập nhật': 'Connected in update mode',
    'Chọn file firmware cho HUD của bạn': 'Choose the firmware file for your HUD',
    '{} · chọn file firmware': '{} · choose firmware file',
    'Không rõ loại HUD': 'Unknown HUD model',
    'Chưa hỗ trợ cập nhật cho loại HUD này.': 'Updates are not supported for this HUD model yet.',
    'Sai firmware: HUD đang kết nối là {}, còn trang này cập nhật cho {}. HUD chưa bị thay đổi. Hãy mở trang cập nhật đúng dòng HUD của bạn.':
      'Wrong firmware: the connected HUD is {}, but this page updates {}. The HUD was not changed. Open the update page for your HUD model.',
    '{} đã vào chế độ cập nhật': '{} entered update mode',
    '{} đã vào chế độ cập nhật (màn đen). Bấm Kết nối HUD, chọn OneHUD-…. Không thấy thì nạp bằng cáp USB trên máy tính.':
      '{} entered update mode (black screen). Tap Connect HUD and pick OneHUD-…. If it is not listed, flash over USB cable on a computer.',
    '{} đã vào chế độ cập nhật. Bấm Kết nối HUD, chọn OneHUD-…. Không thấy thì nạp bằng cáp USB trên máy tính.':
      '{} entered update mode. Tap Connect HUD and pick OneHUD-…. If it is not listed, flash over USB cable on a computer.',
    'Không kết nối được ({}). Ngắt kết nối app VietMap với HUD (hoặc đóng app), đứng gần HUD rồi thử lại.':
      'Could not connect ({}). Disconnect the VietMap app from the HUD (or close the app), stay near the HUD and try again.',
    'Mất kết nối HUD. Bấm Kết nối HUD để thử lại.': 'HUD disconnected. Tap Connect HUD to try again.',
    'Đang kết nối lại…': 'Reconnecting…',
    'Không kết nối lại được. Bấm Kết nối HUD và chọn OneHUD-….': 'Could not reconnect. Tap Connect HUD and pick OneHUD-….',
    'Đã chọn đúng bản firmware cho HUD, đang gửi…': 'Picked the right firmware for this HUD, sending…',
    'Cập nhật xong': 'Update complete',
    'Cập nhật lỗi': 'Update failed',
    'Mất kết nối với HUD giữa chừng. Đứng gần HUD rồi bấm Thử lại (gửi lại từ đầu).': 'Lost the HUD connection midway. Stay near the HUD and tap Try again (starts over).',
    'Lỗi Bluetooth: {}': 'Bluetooth error: {}',
    'Đang bắt đầu…': 'Starting…',
    '{}. HUD chưa bị thay đổi.': '{}. The HUD was not changed.',
    'HUD từ chối gói (BEGIN): {}.': 'HUD rejected the package (BEGIN): {}.',
    'Đang gửi firmware': 'Sending firmware',
    'Truyền lỗi: {}.': 'Transfer error: {}.',
    'HUD dừng nhận ở {}/{} byte ({}, Bluefy lỡ {} lần đọc).': 'HUD stopped receiving at {}/{} bytes ({}, Bluefy missed {} reads).',
    'Đang gửi firmware (Bluefy lỡ {} lần đọc)': 'Sending firmware (Bluefy missed {} reads)',
    'Đang kiểm tra ảnh…': 'Checking the image…',
    'HUD không nhận ảnh (END): {}, {}/{} byte.': 'HUD did not accept the image (END): {}, {}/{} bytes.',
    'Đã cập nhật xong, chúc bạn vui vẻ': 'Update complete, enjoy',
    'Đã cập nhật xong, nhưng HUD chưa được kích hoạt: nếu HUD báo chưa được cấp phép, hãy liên hệ người bán.':
      'Update complete, but the HUD is not activated: if the HUD says it is not licensed, contact the seller.',
    'Đang thoát chế độ cập nhật…': 'Leaving update mode…',
    'HUD chưa có firmware dùng được để quay về. Hãy cập nhật firmware.': 'The HUD has no usable firmware to return to. Update the firmware.',
    'HUD đang khởi động lại về chế độ bình thường.': 'The HUD is restarting into normal mode.',
    'Không gửi được lệnh thoát. Bấm Kết nối HUD, chọn OneHUD-… rồi thử lại.': 'Could not send the exit command. Tap Connect HUD, pick OneHUD-… and try again.',
    'Nạp một lần bằng cáp USB trên máy tính (Chrome hoặc Edge), dùng khi HUD chạy firmware cũ hoặc không vào được chế độ cập nhật. Cài đặt trên HUD được giữ nguyên. Nạp xong cập nhật qua Bluetooth như bình thường.':
      'Flash once over a USB cable on a computer (Chrome or Edge) when the HUD runs old firmware or cannot enter update mode. HUD settings are kept. Afterwards, update over Bluetooth as usual.',
    'Nạp bằng cáp USB': 'Flash over USB cable',
    'Firmware HUD là bản cũ': 'HUD firmware is outdated',
    'Cắm HUD vào máy tính bằng cáp USB rồi bấm nạp.': 'Plug the HUD into the computer with a USB cable, then tap flash.',
    'HUD đang chạy firmware cũ, chưa có chế độ cập nhật qua Bluetooth. Nạp bằng cáp USB một lần.': 'The HUD runs old firmware without Bluetooth update mode. Flash it once over a USB cable.',
    'Nạp bằng cáp cần Chrome hoặc Edge trên máy tính (Web Serial).': 'Cable flashing needs Chrome or Edge on a computer (Web Serial).',
    'Đang nạp bằng cáp USB…': 'Flashing over USB cable…',
    'Thiết bị đang cắm cáp không phải {}. HUD chưa bị thay đổi.': 'The device on the cable is not {}. The HUD was not changed.',
    'Chưa tải được ảnh nạp cáp cho {} (firmware/{}). Kiểm tra mạng rồi thử lại.': 'Could not download the cable image for {} (firmware/{}). Check your network and try again.',
    'Đã nạp xong bằng cáp': 'Cable flashing complete',
    'Đã nạp xong. Bấm Kết nối HUD để cài firmware (chọn OneHUD-… hoặc VIETMAP_HUD trong danh sách).': 'Flashing complete. Tap Connect HUD to install the firmware (pick OneHUD-… or VIETMAP_HUD in the list).',
    'Nạp bằng cáp lỗi': 'Cable flashing failed',
    'Nạp bằng cáp lỗi: {}. Cắm lại cáp rồi thử lại.': 'Cable flashing failed: {}. Replug the cable and try again.',
    'Kết nối HUD trước': 'Connect the HUD first',
    'Sau khi kết nối mới chọn file .bin': 'Choose the .bin file after connecting',

    // settings
    'Cài đặt HUD · OneHUD': 'HUD settings · OneHUD',
    'Cài đặt': 'Settings',
    'Ngắt': 'Disconnect',
    'Khởi động lại': 'Restart',
    'Dùng cài đặt cũ': 'Use previous settings',
    'Mở Bluefy, dán link vào thanh địa chỉ rồi kết nối HUD.': 'Open Bluefy, paste the link into the address bar, then connect the HUD.',
    'Kết nối': 'Connection',
    'Nhấn kết nối và chọn VIETMAP_HUD trong danh sách.': 'Tap connect and pick VIETMAP_HUD in the list.',
    'Nhóm cài đặt': 'Settings groups',
    'Giao diện': 'Display',
    'Hệ thống': 'System',
    'Tốc độ': 'Speed',
    'Khác': 'Other',
    'Lái xe': 'Driving',
    'Tối giản': 'Minimal',
    'Đang chỉ đường thì tự hiện màn Lái xe, hết chỉ đường quay lại màn đã chọn': 'Shows the Driving face while navigating, then returns to the chosen face',
    'Âm thanh': 'Sound',
    'Quá tốc độ': 'Overspeed',
    'Biển báo': 'Signs',
    'Âm lượng loa': 'Speaker volume',
    'Thử loa': 'Test speaker',
    'Thử': 'Test',
    'Độ sáng': 'Brightness',
    'Tự động': 'Auto',
    'Độ sáng theo khung giờ bên dưới': 'Brightness by the time slots below',
    'Khung giờ · từ': 'Time slot · from',
    'độ sáng': 'brightness',
    'Phản chiếu': 'Mirror',
    'Dùng khi chiếu lên kính lái': 'Use when projecting onto the windshield',
    'Nhấp nháy': 'Flash',
    'Nháy màn hình khi quá tốc độ': 'Flash the screen when speeding',
    'Xoay': 'Rotate',
    'Lệch theo %': 'Offset in %',
    'Độ lệch tính bằng km/h': 'Offset in km/h',
    'Độ lệch tính bằng % tốc độ': 'Offset in % of speed',
    'Chỉ OBD': 'OBD only',
    'Chỉ cộng độ lệch khi tốc độ lấy từ OBD2; tốc độ GPS hiện số gốc': 'Add the offset only to OBD2 speed; GPS speed is shown as is',
    'Dải (km/h)': 'Range (km/h)',
    'Độ lệch': 'Offset',
    'Tiện ích': 'Extras',
    'Màn chờ': 'Idle screen',
    'Hiện ảnh khi chưa kết nối app': 'Show an image while no app is connected',
    'Lấy tốc độ và thông số xe từ cục OBD2 Bluetooth': 'Read speed and vehicle data from a Bluetooth OBD2 adapter',
    'Đổi OBD2 sẽ khởi động lại HUD.': 'Changing OBD2 restarts the HUD.',
    'Địa chỉ MAC': 'MAC address',
    'Chuyển tiếp': 'Relay',
    'Nhận dẫn đường qua thiết bị chuyển tiếp (ESP-NOW)': 'Receive navigation through a relay device (ESP-NOW)',
    'Đổi sẽ khởi động lại HUD. Khi bật, Bluetooth tắt: muốn cấu hình qua web lại phải tắt Chuyển tiếp trên HUD.':
      'Changing it restarts the HUD. When on, Bluetooth is off: to configure from the web again, turn Relay off on the HUD.',
    'Phiên bản': 'Version',
    'Mở': 'Open',
    'Đăng ký dùng HUD với app Gofa': 'Register the HUD for the Gofa app',
    'Ảnh màn chờ': 'Idle image',
    'Chọn ảnh': 'Choose image',
    'Xoá ảnh': 'Delete image',
    'Không kết nối được. Ngắt kết nối app dẫn đường với HUD (hoặc đóng app) rồi thử lại. HUD đang bật Chuyển tiếp thì không cấu hình qua web được.':
      'Could not connect. Disconnect the navigation app from the HUD (or close it) and try again. A HUD with Relay on cannot be configured from the web.',
    'Khung {}: giờ bắt đầu': 'Slot {}: start time',
    'Khung {}: độ sáng': 'Slot {}: brightness',
    'Giảm lệch dải {}': 'Lower offset for range {}',
    'Tăng lệch dải {}': 'Raise offset for range {}',
    'Firmware HUD chưa hỗ trợ cấu hình qua web, hãy cập nhật firmware. Nếu đã cập nhật: vào cài đặt Bluetooth của điện thoại, quên thiết bị VIETMAP_HUD rồi thử lại.':
      'The HUD firmware does not support web settings yet; update the firmware. If already updated: in your phone Bluetooth settings, forget VIETMAP_HUD and try again.',
    'Khởi động lại HUD?': 'Restart the HUD?',
    'Đã gửi lệnh thử loa.': 'Speaker test sent.',
    'HUD không nhận lệnh thử loa.': 'The HUD did not accept the speaker test.',
    'HUD sẽ khởi động lại để áp dụng Chuyển tiếp / OBD2.': 'The HUD will restart to apply Relay / OBD2.',
    'Đang lưu…': 'Saving…',
    'Chưa lưu': 'Not saved',
    'HUD từ chối cấu hình (giá trị không hợp lệ).': 'The HUD rejected the settings (invalid value).',
    'Đã lưu, HUD đang khởi động lại.': 'Saved, the HUD is restarting.',
    'Đã lưu lên HUD': 'Saved to the HUD',
    'HUD chưa áp dụng đầy đủ cài đặt. Kiểm tra các giá trị và thử lại.': 'The HUD did not apply all settings. Check the values and try again.',
    'HUD không nhận ảnh, thử lại': 'The HUD did not accept the image, try again',
    'Hiện khi chưa kết nối app. Ảnh phủ kín màn {}×{} (tỉ lệ 3:2, phần thừa bị cắt), GIF dưới {} khung.':
      'Shown while no app is connected. The image fills the {}×{} screen (3:2, the rest is cropped), GIF under {} frames.',
    'Hiện khi chưa kết nối app. Ảnh tỉ lệ 1:1 ({}×{}), nội dung ở giữa vì màn tròn, GIF dưới {} khung.':
      'Shown while no app is connected. Square image ({}×{}), keep the content centered for the round screen, GIF under {} frames.',
    'Hãy thả một file ảnh GIF.': 'Drop a GIF image file.',
    'Không đọc được ảnh.': 'Could not read the image.',
    'Không đọc được ảnh GIF.': 'Could not read the GIF image.',
    'Ảnh quá lớn hoặc quá nhiều chi tiết, hãy chọn ảnh khác.': 'The image is too large or too detailed; choose another one.',
    'Ảnh đã được bớt còn {} khung hình để vừa bộ nhớ HUD.': 'The image was cut to {} frames to fit the HUD memory.',
    'Ảnh động {} khung hình.': 'Animated image, {} frames.',
    'Ảnh tĩnh.': 'Still image.',
    'Không đọc được ảnh, hãy chọn ảnh khác.': 'Could not read the image; choose another one.',
    'HUD không nhận ảnh. Kết nối lại HUD rồi gửi lại.': 'The HUD did not accept the image. Reconnect the HUD and send it again.',
    'Mất kết nối HUD, ảnh cũ vẫn giữ nguyên.': 'HUD disconnected; the old image is kept.',
    'Đã gửi ảnh lên HUD': 'Image sent to the HUD',
    'Xoá ảnh màn chờ trên HUD?': 'Delete the idle image on the HUD?',
    'Đã xoá ảnh màn chờ.': 'Idle image deleted.',
    'HUD cần cập nhật firmware để dùng trang này': 'The HUD needs a firmware update to use this page',
    '{} phải trong {}: {}': '{} must be within {}: {}',
    'Giờ phải theo bước 30 phút: {}': 'Time must be in 30-minute steps: {}',
    'Mặt hiển thị không hợp lệ: {}': 'Invalid display face: {}',
    'Giờ': 'Time',
    'Độ sáng khung giờ': 'Time slot brightness',
  };
  const KEY = 'onehud_lang', ATTRS = ['placeholder', 'title', 'aria-label', 'alt'];
  const exact = new Map(), patterns = [];
  for (const [vi, en] of Object.entries(EN)) {
    if (!vi.includes('{}')) { exact.set(vi, en); continue; }
    const re = vi.split('{}').map((s) => s.replace(/[.*+?^$()|[\]\\]/g, '\\$&')).join('(.+?)');
    patterns.push([new RegExp('^' + re + '$', 's'), en, vi.length]);
  }
  patterns.sort((a, b) => b[2] - a[2]);   // longest (most specific) first
  const tr = (s) => {
    const core = s.trim();
    if (!core) return s;
    let out = exact.get(core);
    if (out === undefined) for (const [re, en] of patterns) {
      const m = core.match(re);
      if (m) { let i = 1; out = en.replace(/\{\}/g, () => tr(m[i++])); break; }
    }
    return out === undefined ? s : s.replace(core, () => out);
  };
  let lang = localStorage.getItem(KEY) === 'en' ? 'en' : 'vi';
  const origText = new WeakMap(), origAttr = new WeakMap();
  const doText = (n) => {
    const p = n.parentNode;
    if (!p || p.nodeName === 'SCRIPT' || p.nodeName === 'STYLE' || p.closest?.('[data-en-html]')) return;
    if (lang === 'vi') { const o = origText.get(n); if (o !== undefined && n.data !== o) n.data = o; return; }
    const o = origText.get(n);
    const src = o !== undefined && n.data === EN_CACHE.get(n) ? o : n.data;
    const t = tr(src);
    if (t === src) { origText.delete(n); return; }
    origText.set(n, src); EN_CACHE.set(n, t);
    if (n.data !== t) n.data = t;
  };
  const EN_CACHE = new WeakMap();
  const doAttrs = (el) => {
    let o = origAttr.get(el);
    for (const a of ATTRS.concat(el.matches('meta[name="description"]') ? ['content'] : [])) {
      if (!el.hasAttribute(a)) continue;
      const cur = el.getAttribute(a);
      if (lang === 'vi') { if (o && o[a] !== undefined && o[a].en === cur) el.setAttribute(a, o[a].vi); continue; }
      const src = o && o[a] && o[a].en === cur ? o[a].vi : cur;
      const t = tr(src);
      if (t === src) continue;
      if (!o) origAttr.set(el, (o = {}));
      o[a] = { vi: src, en: t };
      if (cur !== t) el.setAttribute(a, t);
    }
  };
  const walk = (root) => {
    if (root.nodeType === 3) return doText(root);
    if (root.nodeType !== 1) return;
    doAttrs(root);
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    for (let n = w.nextNode(); n; n = w.nextNode()) n.nodeType === 3 ? doText(n) : doAttrs(n);
  };
  let busy = false;
  // data-en-html: whole-element English markup, for word order the text table cannot express
  const origHtml = new WeakMap();
  const apply = () => {
    busy = true;
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-en-html]').forEach((el) => {
      if (!origHtml.has(el)) origHtml.set(el, el.innerHTML);
      el.innerHTML = lang === 'en' ? el.dataset.enHtml : origHtml.get(el);
    });
    walk(document.documentElement);
    document.querySelectorAll('.lang-btn').forEach((b) => b.classList.toggle('active', b.dataset.lang === lang));
    busy = false;
  };
  new MutationObserver((list) => {
    if (busy || lang === 'vi') return;
    busy = true;
    for (const m of list) {
      if (m.type === 'childList') m.addedNodes.forEach(walk);
      else if (m.type === 'characterData') doText(m.target);
      else doAttrs(m.target);
    }
    busy = false;
  }).observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS.concat('content') });
  for (const f of ['alert', 'confirm']) {
    const orig = window[f].bind(window);
    window[f] = (msg) => orig(lang === 'en' && typeof msg === 'string' ? tr(msg) : msg);
  }
  const css = document.createElement('style');
  css.textContent = '[data-lang-slot]{align-items:center}.lang-switch{display:inline-flex;gap:4px;padding:2px;border:1px solid var(--border,rgba(255,255,255,.12));border-radius:10px;background:rgba(255,255,255,.03)}'
    + '.lang-btn{min-width:38px;height:28px;padding:0 8px;border-radius:7px;border:1px solid transparent;background:transparent;color:var(--muted,#8b98a5);font-family:var(--mono,monospace);font-size:12px;cursor:pointer}'
    + '.lang-btn:hover{color:var(--text,#fff)}.lang-btn.active{color:var(--accent,#24c26a);border-color:var(--accent,#24c26a);background:rgba(36,194,106,.12)}';
  const start = () => {
    document.head.appendChild(css);
    const header = document.querySelector('[data-lang-slot]') || document.querySelector('header');
    if (header && !document.querySelector('.lang-switch')) {
      const sw = document.createElement('div');
      sw.className = 'lang-switch';
      sw.setAttribute('aria-label', 'Language');
      sw.innerHTML = '<button type="button" class="lang-btn" data-lang="vi">VI</button><button type="button" class="lang-btn" data-lang="en">EN</button>';
      header.appendChild(sw);
    }
    document.querySelectorAll('.lang-btn').forEach((b) => b.addEventListener('click', () => {
      lang = b.dataset.lang === 'en' ? 'en' : 'vi';
      localStorage.setItem(KEY, lang);
      apply();
    }));
    apply();
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

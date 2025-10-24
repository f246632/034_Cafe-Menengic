#!/bin/bash
# Download images from Google URLs
urls=(
"https://lh3.googleusercontent.com/gps-cs-s/AC9h4npxi04RhK14TDRjSUzt9jkyvYKvQ9Qzs71tKVGBXWtIKuZF-u0YiZ7RmBU_nVMegj3rfd549XdsZbzgy4Ml4ItGBmNtuaDyBs3zIQkUnctnuTfPp5szDXNDOAJGiv5wuvvKr9KM=w408-h302-k-no"
"https://lh3.googleusercontent.com/gps-cs-s/AG0ilSyaBNMEpF_9YtuGCz4FTUBwQtAUxxJqrMkTdXkcE5C8aR0ABvpchDWd8h-Y2c3vY8phypelwSTj5nyGrnb365WwFPLHTYhsb5OAzxEFp54TJzSiZxzokzxTDO4oLtDALQ1NwXhM=w1920-h1080-k-no"
"https://lh3.googleusercontent.com/gps-cs-s/AG0ilSy-l1oxw1gkcMEK2Xwv4DXYxTXQzgDZlkTllxtpA7edELf5yxc1EpfgM3X7scdDPpnJDGVXmLcAJutyRz8aignL2SZ4Q6KNF5C3u5bmV26HUs9O4CciUA1QHpYCUI4bcf9CuhUS=w1920-h1080-k-no"
"https://lh3.googleusercontent.com/gps-cs-s/AG0ilSztkICWazzHNAd3qX_haTti_ukbLziOYl6CMqYhdvrw4V9jbtVTXTZ8aqJZTk2HQBh6VKrkc235SZk_d7jNbkgr2Y8J8wWUmx-WrHV3x3f1Q-x9NltPHwO58hMV9IpeUPeQU29y=w1920-h1080-k-no"
"https://lh3.googleusercontent.com/gps-cs-s/AG0ilSxE9iB7pzTdBTs1ytwr2rIusb4cto37KqMjboXKWnZI_XFZOcv4mc-NagB8b4V90CHwd7NjI7b4L9dqJADP8MT58YNw-Uy95w0at5RJmv04jPOP4KjcvaA1RzeZhZFZG3S8GhtF=w1920-h1080-k-no"
"https://lh3.googleusercontent.com/gps-cs-s/AG0ilSxlRHG4tTZxbLFmC8rrw8jnNw1rvp6TJBV_W3eWbARGXCcEtJ-EXZcicVtvQQIPHIcMECMN94yIuAzdnXoznkPwqCD83iv2VRDIAcViYmpyJrfJFWyA-7hy3XysGWz-iqdnvXx0Iw=w1920-h1080-k-no"
"https://lh3.googleusercontent.com/gps-cs-s/AG0ilSy0YLv5kFyS7N3Tped4T9mhB_SF_hxiE5FOJs8sE77bd0JALP0RrNWXS6l4YEMUyjZpewva92XoLFojdEjeJZuA1BQmikraOFBYu6JxuvyVayYAIE1KEbgF7dQMS6Hpk1Z3TMqUwg=w1920-h1080-k-no"
"https://lh3.googleusercontent.com/gps-cs-s/AG0ilSzJ_kjvZko9cUK-jKB_y3ocZNW4NVF2JjvugI416So6xBAfDr3dtAF7PKe5h8pwbOkLg5uMFzO9M2j5etYPNj-xsfOCtcaSRZapZv6HXCBUXcIbjYa1l5xpLxH3gVPhnErDqnfR=w1920-h1080-k-no"
"https://lh3.googleusercontent.com/gps-cs-s/AG0ilSxS9fYOlvciiJj2mz5PEY7KLb3KhJmm_stE6l1jqIRKxjbNGlTDMoCBWCRKyVP8CNnrcMqKXswiJj7NcKo1nI_bIgonIhEYn6Ukq1maLnOLqOfXwOg7sAtR6yxkCfNYm_o7snRG=w1920-h1080-k-no"
"https://lh3.googleusercontent.com/gps-cs-s/AG0ilSzkS7G2rtnra4Ox-gEGYpTB05KnCgVFCqVbiszofDzLfhecOq4M_g1d3iz8YwHkPS6K1BcCkBgl33PBIPmHWTXWABpwykQw-JH-tpV6kHdACJEMbZeKjs2T7BGDar49y1WUVc7Z=w1920-h1080-k-no"
"https://lh3.googleusercontent.com/gps-cs-s/AG0ilSz-sKG12gkMmlJpA5Z7kE9HH5tFlAWnMeCg3MGKyM4T6wyaWsd649qBiAXPI4v5bdykgxn6YQiecxqW72zmcU0cVvVRi-8k6PcrTPB9oxLA-SMFchimpABsPZNqy47Mwh2rpRLUQg=w1920-h1080-k-no"
)

counter=1
for url in "${urls[@]}"; do
  echo "Downloading image $counter..."
  curl -s -o "cafe-image-$counter.jpg" "$url"
  counter=$((counter+1))
done

echo "Downloaded ${#urls[@]} images"

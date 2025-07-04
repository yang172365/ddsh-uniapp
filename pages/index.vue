<!-- <template>
    <view class="container">
        <view class="content">
            <map
                :scale="14"
                :show-location="true"
                :show-compass="true"
                class="map-content"
                :latitude="position.latitude"
                :longitude="position.longitude"
                :markers="markers"
                @markertap="handleOpen"
                @callouttap="handleOpen"
            ></map>
            <view class="map-btn" @click="handleOpen">开始导航</view>
        </view>
    </view>
</template>

<script>
export default {
    data() {
        return {
            countryName: "", //地址名
            position: {
                latitude: "",
                longitude: "",
                name: "",
                address: "",
            },
        };
    },
    computed: {
        markers() {
            const { longitude, latitude } = this.position;
            return [
                {
                    id: 0,
                    latitude, //纬度
                    longitude, //经度
                    iconPath: "../../static/img/index/map.png", //显示的图标
                    rotate: 0, // 旋转度数
                    width: 28, //宽
                    height: 40, //高
                    title: "标记位置", //标注点名
                    alpha: 0.5, //透明度
                    callout: {
                        //自定义标记点上方的气泡窗口 点击有效
                        content: this.position.name, //文本
                        padding: 10,
                        color: "#3D3D3D", //文字颜色
                        fontSize: "36rpx", //文本大小
                        borderRadius: 10, //边框圆角
                        bgColor: "#fff", //背景颜色
                        display: "ALWAYS", //常显
                    },
                },
            ];
        },
    },

    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: function (options) {
        console.log(options);
        //此处暂时写死，方便使用，按逻辑是从地址栏里获取到的地址名称
        options.countryName = "天安门广场";

        this.countryName = options.countryName || "";
        this.position.name = this.countryName;
        this.convert(); //根据地址名称获取坐标
    },
    methods: {
        // 跳转地图
        openMap() {
            var url = "";
            if (plus.os.name == "Android") {
                var hasBaiduMap = plus.runtime.isApplicationExist({
                    pname: "com.baidu.BaiduMap",
                    action: "baidumap://",
                });
                var hasAmap = plus.runtime.isApplicationExist({
                    pname: "com.autonavi.minimap",
                    action: "androidamap://",
                });
                var urlBaiduMap =
                    "baidumap://map/marker?location=39.968789,116.347247&title=DCloud&src=Hello%20uni-app";
                var urlAmap =
                    "androidamap://viewMap?sourceApplication=Hello%20uni-app&poiname=DCloud&lat=39.9631018208&lon=116.3406135236&dev=0";
                if (hasAmap && hasBaiduMap) {
                    plus.nativeUI.actionSheet(
                        {
                            title: "选择地图应用",
                            cancel: "取消",
                            buttons: [
                                { title: "百度地图" },
                                { title: "高德地图" },
                            ],
                        },
                        function (e) {
                            switch (e.index) {
                                case 1:
                                    plus.runtime.openURL(urlBaiduMap);
                                    break;
                                case 2:
                                    plus.runtime.openURL(urlAmap);
                                    break;
                            }
                        }
                    );
                } else if (hasAmap) {
                    plus.runtime.openURL(urlAmap);
                } else if (hasBaiduMap) {
                    plus.runtime.openURL(urlBaiduMap);
                } else {
                    url =
                        "geo:39.96310,116.340698?q=%e6%95%b0%e5%ad%97%e5%a4%a9%e5%a0%82";
                    plus.runtime.openURL(url); //如果是国外应用，应该优先使用这个，会启动google地图。这个接口不能统一坐标系，进入百度地图时会有偏差
                }
            } else {
                // iOS上获取本机是否安装了百度高德地图，需要在manifest里配置，在manifest.json文件app-plus->distribute->apple->urlschemewhitelist节点下添加（如urlschemewhitelist:["iosamap","baidumap"]）
                plus.nativeUI.actionSheet(
                    {
                        title: "选择地图应用",
                        cancel: "取消",
                        buttons: [
                            { title: "Apple地图" },
                            { title: "百度地图" },
                            { title: "高德地图" },
                        ],
                    },
                    function (e) {
                        console.log("e.index: " + e.index);
                        switch (e.index) {
                            case 1:
                                url =
                                    "http://maps.apple.com/?q=%e6%95%b0%e5%ad%97%e5%a4%a9%e5%a0%82&ll=39.96310,116.340698&spn=0.008766,0.019441";
                                break;
                            case 2:
                                url =
                                    "baidumap://map/marker?location=39.968789,116.347247&title=DCloud&src=Hello%20uni-app";
                                break;
                            case 3:
                                url =
                                    "iosamap://viewMap?sourceApplication=Hello%20uni-app&poiname=DCloud&lat=39.9631018208&lon=116.3406135236&dev=0";
                                break;
                            default:
                                break;
                        }
                        if (url != "") {
                            plus.runtime.openURL(url, function (e) {
                                plus.nativeUI.alert("本机未安装指定的地图应用");
                            });
                        }
                    }
                );
            }
        },

        // 根据地址名称获取坐标
        //（！！convert() 此方法是为了后台没有返回经纬度坐标时，前台通过地址名称自己获取坐标！！）
        convert() {
            // 新建一个正逆地址解析类
            //！！！！！UniApp调用腾讯地图TMap的方法在下一篇有详细讲解！！！！！！
            let geocoder = new TMap.service.Geocoder();
            // 将给定的地址转换为坐标位置
            geocoder
                .getLocation({
                    address: this.countryName,
                })
                .then((result) => {
                    this.position.longitude = result.result.location.lng;
                    this.position.latitude = result.result.location.lat;
                });
        },
        // 选择地图
        handleOpen() {
            let that = this;
            uni.showActionSheet({
                itemList: ["高德地图", "百度地图", "腾讯地图"],
                success: function (res) {
                    that.guide(res.tapIndex);
                },
                fail: function (res) {
                    console.log(res.errMsg);
                },
            });
        },
        guide(signMap) {
            uni.showLoading({
                title: "跳转中",
            });
            let { position } = this;
            if (position.name && position.name != "") {
                //地点位置position.name 地点经纬度lng lat
                var lng = position.longitude;
                var lat = position.latitude;
                if (signMap == 0) {
                    // 高德地图
                    uni.getSystemInfo({
                        success: (res) => {
                            if (res.platform === "android") {
                                window.location.href =
                                    "androidamap://viewMap?sourceApplication=appname&poiname=" +
                                    position.name +
                                    "&lat=" +
                                    lat +
                                    "&lon=" +
                                    lng +
                                    "&dev=0";
                                //判断是否跳转
                                setTimeout(function () {
                                    let hidden =
                                        window.document.hidden ||
                                        window.document.mozHidden ||
                                        window.document.msHidden ||
                                        window.document.webkitHidden;
                                    if (
                                        typeof hidden == "undefined" ||
                                        hidden == false
                                    ) {
                                        //调用高德地图
                                        window.location.href =
                                            "https://uri.amap.com/marker?position=" +
                                            lng +
                                            "," +
                                            lat +
                                            "&name=" +
                                            position.name;
                                    }
                                }, 2000);
                            } else {
                                window.location.href =
                                    "iosamap://viewMap?sourceApplication=appname&poiname=" +
                                    position.name +
                                    "&lat=" +
                                    lat +
                                    "&lon=" +
                                    lng +
                                    "&dev=0";
                                //判断是否跳转
                                setTimeout(function () {
                                    let hidden =
                                        window.document.hidden ||
                                        window.document.mozHidden ||
                                        window.document.msHidden ||
                                        window.document.webkitHidden;
                                    if (
                                        typeof hidden == "undefined" ||
                                        hidden == false
                                    ) {
                                        //调用高德地图
                                        window.location.href =
                                            "https://uri.amap.com/marker?position=" +
                                            lng +
                                            "," +
                                            lat +
                                            "&name=" +
                                            position.name;
                                    }
                                }, 2000);
                            }
                        },
                    });
                } else if (signMap == 1) {
                    // 百度地图
                    uni.getSystemInfo({
                        success: (res) => {
                            if (res.platform === "android") {
                                let d = new Date();
                                let t0 = d.getTime();
                                window.location.href =
                                    "androidamap://viewMap?sourceApplication=appname&poiname=" +
                                    position.name +
                                    "&lat=" +
                                    lat +
                                    "&lon=" +
                                    lng +
                                    "&dev=0";
                                //由于打开需要1～2秒，利用这个时间差来处理－－打开app后，返回h5页面会出现页面变成app下载页面，影响用户体验
                                var delay = setInterval(function () {
                                    var d = new Date();
                                    var t1 = d.getTime();
                                    if (t1 - t0 < 3000 && t1 - t0 > 2000) {
                                        window.location.href =
                                            "http://api.map.baidu.com/marker?location=" +
                                            lat +
                                            "," +
                                            lng +
                                            "&title=" +
                                            position.name +
                                            "&content=地点&output=html&src=webapp.baidu.openAPIdemo";
                                    }
                                    if (t1 - t0 >= 3000) {
                                        clearInterval(delay);
                                    }
                                }, 1000);
                            } else {
                                let d = new Date();
                                let t0 = d.getTime();
                                window.location.href =
                                    "iosamap://viewMap?sourceApplication=appname&poiname=" +
                                    position.name +
                                    "&lat=" +
                                    lat +
                                    "&lon=" +
                                    lng +
                                    "&dev=0";
                                //由于打开需要1～2秒，利用这个时间差来处理－－打开app后，返回h5页面会出现页面变成app下载页面，影响用户体验
                                let delay = setInterval(function () {
                                    var d = new Date();
                                    var t1 = d.getTime();
                                    if (t1 - t0 < 3000 && t1 - t0 > 2000) {
                                        window.location.href =
                                            "http://api.map.baidu.com/marker?location=" +
                                            lat +
                                            "," +
                                            lng +
                                            "&title=" +
                                            position.name +
                                            "&content=地点&output=html&src=webapp.baidu.openAPIdemo";
                                    }
                                    if (t1 - t0 >= 3000) {
                                        clearInterval(delay);
                                    }
                                }, 1000);
                            }
                        },
                    });
                } else {
                    // 腾讯地图
                    uni.getSystemInfo({
                        success: (res) => {
                            if (res.platform === "android") {
                                window.location.href =
                                    "androidamap://viewMap?sourceApplication=appname&poiname=" +
                                    position.name +
                                    "&lat=" +
                                    lat +
                                    "&lon=" +
                                    lng +
                                    "&dev=0";
                                //判断是否跳转
                                setTimeout(function () {
                                    let hidden =
                                        window.document.hidden ||
                                        window.document.mozHidden ||
                                        window.document.msHidden ||
                                        window.document.webkitHidden;
                                    if (
                                        typeof hidden == "undefined" ||
                                        hidden == false
                                    ) {
                                        //调用腾讯地图
                                        window.location.href = `https://apis.map.qq.com/uri/v1/marker?marker=coord:(${lat},${lng})&addr:${position.name}`;
                                    }
                                }, 2000);
                            } else {
                                window.location.href =
                                    "iosamap://viewMap?sourceApplication=appname&poiname=" +
                                    position.name +
                                    "&lat=" +
                                    lat +
                                    "&lon=" +
                                    lng +
                                    "&dev=0";
                                //判断是否跳转
                                setTimeout(function () {
                                    let hidden =
                                        window.document.hidden ||
                                        window.document.mozHidden ||
                                        window.document.msHidden ||
                                        window.document.webkitHidden;
                                    if (
                                        typeof hidden == "undefined" ||
                                        hidden == false
                                    ) {
                                        //调用高德地图
                                        window.location.href = `https://apis.map.qq.com/uri/v1/marker?marker=coord:(${lat},${lng})&addr:${position.name}`;
                                    }
                                }, 2000);
                            }
                        },
                    });
                }
            } else {
                uni.showToast({
                    title: "暂不知道该地点位置",
                    icon: "none",
                    duration: 2000,
                });
            }
            setTimeout(function () {
                uni.hideLoading();
            }, 2000);
        },
    },
};
</script>

<style>
.container {
}

/* 内容 */
.content {
}

.map-content {
    width: 100%;
    height: calc(100vh - 80rpx);
}

.map-btn {
    width: 710rpx;
    height: 88rpx;
    line-height: 88rpx;
    border-radius: 60rpx;
    background: #ce3b34;
    color: #fff;
    text-align: center;
    position: fixed;
    bottom: 24rpx;
    left: 20rpx;
    font-size: 32rpx;
}
</style> -->

<template>
	<view class="index">
		<view class="index-content">
			<u-picker :show="showPickerProcessing" :columns="columnsProcessing" keyName="merchantName"
				@confirm="handleConfirmProcessing" @cancel="handleConfrimProcessing"></u-picker>
			<u-picker :show="showPickerText" :columns="columns" keyName="name" ref="uPicker"
				@confirm="handleConfirmText" @change="handleChange" @cancel="handleConfrimText"></u-picker>
			<view class="grid-body">
				<!-- <view class="" v-if="hasPermissions"> -->
				<uni-grid :column="4" :showBorder="false">
					<uni-grid-item v-if="checkPermi(['shddcllhdr','shddcllslh','shddlhxxck','shddfhdr','shddfhls','shddfhxxck','shddclqhddxx'])">
						<view class="grid-item-box" @click="handlePage(1)">
							<!-- <uni-icons type="person-filled" size="30"></uni-icons> -->
							<image src="/static/images/ddcl.png" mode=""></image>
							<text class="text">订单处理</text>
						</view>
					</uni-grid-item>
					<uni-grid-item v-if="checkPermi(['shddzzdh','shddzzfh','shddzzzzddxxck','shddzzlszzddxxck'])">
						<view class="grid-item-box" @click="handlePage(2)">
							<!-- <uni-icons type="staff-filled" size="30"></uni-icons> -->
							<image src="/static/images/ddgl.png" mode=""></image>
							<text class="text">订单管理</text>
						</view>
					</uni-grid-item>
					<uni-grid-item
						v-if="checkPermi(['ddpsqh','ddpsdh','ddpsxsck','ddpslsxxck'])">
						<view class="grid-item-box" @click="handlePage(3)">
							<!-- <uni-icons type="color" size="30"></uni-icons> -->
							<image src="/static/images/ddps.png" mode=""></image>
							<text class="text">订单配送</text>
						</view>
					</uni-grid-item>
					<uni-grid-item
						v-if="checkPermi(['khfwrk','khfwrkddxx','khfwlsrkxx','khfwddhx','khfwddddxx','khfwlsdddd','khfwshdj','khfwshdjxx','khfwlsshdj','khfwfj','khfwfjddxx','khfwlsfjxx'])">
						<view class="grid-item-box" @click="handlePage(4)">
							<!-- <uni-icons type="settings-filled" size="30"></uni-icons> -->
							<image src="/static/images/khfw.png" mode=""></image>
							<text class="text">客户服务</text>
						</view>
					</uni-grid-item>
				</uni-grid>
			</view>
			<!-- 	<view class="order">
				<view class="item" v-for="item in dataList" :key="item.id" @click="handlePage(item)">
					<image :src="item.image" class="cu-avatar xl" mode="widthFix" />
					<text>{{ item.text }}</text>
				</view>
			</view> -->
		</view>
	</view>
</template>

<script>
	import OrderHeader from "@/components/OrderHeader";
	import OrderStatus from "@/components/OrderStatus";
	import OrderButton from "@/components/OrderButton";
	import OrderExpand from "@/components/OrderExpand";
	import OrderServiceStoreContent from "@/components/OrderContent/serviceStore.vue";
	import OrderMerchantContent from "@/components/OrderContent/merchant.vue";
	import {
		commodityMerchantList,
	} from "@/api/system/userOrder"
	export default {
		data() {
			return {
				dataList: [{
						id: 1,
						image: "/static/profile.jpg",
						text: "订单处理",
						page: "/pages/orderProcessing/index",
						title: "商户",
					},
					{
						id: 2,
						image: "/static/profile.jpg",
						text: "订单管理",
						page: "/pages/orderProcessing/index",
						title: "商户",
					},
					{
						id: 3,
						image: "/static/profile.jpg",
						text: "订单配送",
						page: "/pages/orderDelivery/index",
						title: "商户",
					},
					{
						id: 4,
						image: "/static/profile.jpg",
						text: "客户服务",
						page: "/pages/orderProcessing/index",
						title: "商户",
					},
				],
				optionText: {
					name: "",
					value: "",
				},
				columnsProcessing: [],
				columns: [],
				columnsText: [
					[],
					[]
				],
				columnsDelivery: [{
						id: 1,
						name: "七星街道商户",
						value: "1",
						children: [{
								id: 1,
								name: "路线1",
								value: "11",
							},
							{
								id: 2,
								name: "路线2",
								value: "12",
							},
						],
					},
					{
						id: 2,
						name: "八里桥道商户",
						value: "2",
						children: [{
								id: 3,
								name: "路线3",
								value: "21",
							},
							{
								id: 4,
								name: "路线4",
								value: "22",
							},
						],
					},
				],
				showPickerProcessing: false,
				showPickerText: false,
				pickerTitle: "",
				optionModal: 1,
				orderHeader: {
					id: 1,
					name: "名称1",
					phone: "1377656324",
					node: "节点名称",
					num: 6,
					address: "新昌",
					flag: true,
					expand: false,
					children: [],
					type: 1,
				},
				orderStatus: {
					id: 1,
					name: "服务门店商户名称",
					status: "订单状态",
					num: 3423,
				},
				orderButton: [{
						id: 1,
						name: "完成",
						handle: this.handleComplete,
					},
					{
						id: 2,
						name: "核销",
						handle: this.handleWriteOff,
					},
				],
				orderServiceStoreContent: {
					id: 1,
					name: "人员",
					phone: "1377656324",
					time: "2024-12-12 10：43：23",
					nameSecond: "人员2",
					phoneSecond: "1377656324",
					startTime: "2024-12-13 10：43：23",
					endTime: "2024-12-13 11：31：30",
				},
				orderMerchantContent: {
					id: 1,
					name: "人员",
					phone: "1377656324",
					startTime: "2024-12-13 10：43：23",
					endTime: "2024-12-13 11：31：30",
				},
				valId: '',
				requiredPermissions: 'bus:apShoppingChildOrder:list'
			};
		},

		components: {
			OrderHeader,
			OrderStatus,
			OrderButton,
			OrderExpand,
			OrderServiceStoreContent,
			OrderMerchantContent,
		},
		onLoad() {


		},
		computed: {
			hasPermissions() {
				const all_permission = "*:*:*";
				const permissions = this.$store.getters.permissions;
				const requiredPermissions = this.requiredPermissions.split(',').map(flag => flag.trim());
				return requiredPermissions.some(permissionFlag => {
					return permissions.some(permission => {
						return all_permission === permission || permission === permissionFlag;
					});
				});
			}
		},
		methods: {
			handlePage(val) {
				console.log('val', val);
				this.valId = val
				if (this.valId == 1) {
					this.$tab.navigateTo(
						'/pages/orderProcessingA/choose'
					);
				} else if (this.valId == 3) {
					this.$tab.navigateTo(
						'/pages/delivery/choose'
					);
				} else if (this.valId == 2) {
					this.$tab.navigateTo(
						'/pages/transfer/choose'
					);
				} else if (this.valId == 4) {
					this.$tab.navigateTo(
						'/pages/customer/choose'
					);
				}
				// console.log('val', val);
				// this.columnsProcessing = []
				// if (val.id <= 3) {
				// 	commodityMerchantList().then(res => {
				// 		if (res.code == 200) {
				// 			this.showPickerProcessing = true;
				// 			this.columnsProcessing.push(res.rows)
				// 		}
				// 	})
				// }
				// this.pickerTitle = "请选择" + val.title;
				// this.pageData = val;
				// if (val.id === 1) {
				// 	this.showPickerProcessing = true;
				// } else if (val.id === 3) {
				// 	this.columnsText[0] = this.columnsDelivery;
				// 	this.columnsText[1] = this.columnsDelivery[0].children;
				// 	this.columns = this.columnsText
				// 	this.showPickerText = true;
				// }
				// console.log(val.id, "v", this.columns);
			},
			handleChange(e) {
				const {
					columnIndex,
					value,
					values,
					index,
					picker = this.$refs.uPicker,
				} = e;
				// console.log(index, columnIndex, "handleChange", value, values);
				if (columnIndex === 0) {
					picker.setColumnValues(1, values[0][index].children);
				}
			},
			handleConfirmProcessing(val) {
				// this.showPickerProcessing = false;
				// this.$tab.navigateTo(
				// 	'/pages/orderProcessing/index' + "?merchantId=" + val.value[0].merchantId
				// );
				if (this.valId == 1) {
					this.$tab.navigateTo(
						'/pages/orderProcessingA/choose?merchantId=' + val.value[0].merchantId
					);
				} else if (this.valId == 3) {
					this.$tab.navigateTo(
						'/pages/delivery/choose?merchantId=' + val.value[0].merchantId
					);
				} else if (this.valId == 2) {
					this.$tab.navigateTo(
						'/pages/transfer/choose?merchantId=' + val.value[0].merchantId
					);
				}
			},
			changeGrid(e) {
				console.log('eeee', e);
				let {
					index
				} = e.detail
				console.log(index);
			},
			handleConfirmText(val) {
				console.log(val, "te", this.columnsText);
				let data = {};
				let node = val.value[1] ?
					val.value[1] :
					this.columns[0][0].children[0];
				data = {
					...val.value[0],
					node: node,
				};
				this.showPickerText = false;
				this.$tab.navigateTo(
					this.pageData.page + "?data=" + JSON.stringify(data)
				);
			},
			handleConfrimProcessing() {
				this.showPickerProcessing = false;
			},
			handleConfrimText() {
				this.showPickerText = false;
				this.$refs.uPicker.setIndexs([0, 0], true);
			},
			handleComplete(val) {
				console.log("完成", val);
			},
			handleWriteOff(val) {
				console.log("核销", val);
			},
		},
	};
</script>

<style lang="scss" scoped>
	.grid-item-box {
		flex: 1;
		/* #ifndef APP-NVUE */
		display: flex;
		/* #endif */
		flex-direction: column;
		align-items: center;
		justify-content: center;
		padding: 15px 0;

		image {
			width: 80rpx;
			height: 80rpx;
		}

		.text {
			text-align: center;
			font-size: 26rpx;
			margin-top: 10rpx;
		}
	}

	.index {
		.index-content {
			width: 100%;

			.order {
				display: flex;
				justify-content: space-between;
				align-items: center;
				padding: 10rpx 30rpx;

				.item {
					display: flex;
					flex-direction: column;
					align-items: center;

					image {
						width: 130rpx;
					}

					text {
						width: 118rpx;
						border: 1px solid #000;
						padding: 6rpx;
					}
				}
			}

			.marker {
				position: fixed;
				top: 0;
				bottom: 0;
				left: 0;
				right: 0;
				background: rgba(0, 0, 0, 0.3);
			}

			.modal {
				position: fixed;
				top: 50%;
				left: 50%;
				transform: translate(-50%, -50%);
				width: 70%;
				background: #fff;
				padding: 20rpx 30rpx;

				>text {
					text-align: center;
					font-weight: 700;
					display: block;
				}

				.top {
					margin: 30rpx 0;

					select {
						margin-left: 20rpx;
						width: 260rpx;
						padding: 6rpx 10rpx;
						border-radius: 10rpx;
					}
				}

				.bottom {
					display: flex;
					justify-content: center;

					button {
						height: 60rpx;
						line-height: 40rpx;
						padding: 10rpx 40rpx;
						font-size: 28rpx;
						border: 1px solid #000;
						border-radius: 10rpx;
						background: none;
						margin: 0 0 0 20rpx;
					}
				}
			}
		}

		// .index-content ::v-deep .u-toolbar {
		// 	height: 100rpx;
		// }

		// .index-content ::v-deep .u-toolbar {
		// 	height: 80rpx;
		// }

		// .index-content ::v-deep .u-toolbar__wrapper__cancel,
		// .index-content ::v-deep .u-toolbar__wrapper__confirm {
		// 	font-size: 28rpx;
		// }

		// .index-content ::v-deep .uni-picker-view-content {
		// 	padding: 136rpx 0 !important;
		// }

		// .index-content ::v-deep .u-picker__view {
		// 	height: 320rpx !important;
		// }

		// .index-content ::v-deep .u-picker__view__column__item {
		// 	display: block;
		// 	font-size: 30rpx;
		// 	height: 44rpx !important;
		// 	line-height: 44rpx !important;
		// }
	}
</style>
# 诊疗通知中继的收件权与回执隔离

桐霁诊疗点的通知数据分属诊室、受理窗口与接收信道。资料中的所有人员、机构、内容和收件事件均为合成演练数据。

## 本地资料

- `samples/notice-events.json`。诊室的说明版本和预约时间，金额以分表示。
- `samples/contact-entries.json`。入口代次及其所有者。private 和 shared 分别表示独用和共用信道。
- `samples/delegations.json`。授权记录指向说明持有人及代收人实际使用的信道代次。时间范围使用半开区间。
- `samples/inbox-observations.json`。同一投递尝试以 attempt 定位。queued 为进入队列，visible 为可见，unknown 为入口无法确认是否可见。occurredAt 和 receivedAt 是不同的演练时间。

## 使用资料

使用 Node.js 22.23.4。项目资料工具只使用 Node.js 标准库。

`npm run samples` 读取本地资料清单并显示各类记录数。

`npm test` 检查来源是否可读、入口与代收人的登记及收件回报的引用是否可定位。

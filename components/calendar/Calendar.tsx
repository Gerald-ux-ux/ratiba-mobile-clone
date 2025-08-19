import AgendaListItem from "@/components/calendar/AgendaListItem";
import { agendaItems, getMarkedDates } from "@/lib/mocks/agenda";
import { getTheme, lightThemeColor } from "@/lib/mocks/theme";
import { format } from "date-fns";
import React, { useCallback, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  Easing,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import {
  AgendaList,
  CalendarProvider,
  CalendarUtils,
  DateData,
  ExpandableCalendar,
} from "react-native-calendars";
import { Event } from "react-native-calendars/src/timeline/EventBlock";
import { Text } from "../nativewindui/Text";
const leftArrowIcon = require("@/assets/images/calendar/previous.png");
const rightArrowIcon = require("@/assets/images/calendar/next.png");

const initialDate = "2025-08-04";

const testIDs = {
  menu: {
    CONTAINER: "menu",
    CALENDARS: "calendars_btn",
    CALENDAR_LIST: "calendar_list_btn",
    HORIZONTAL_LIST: "horizontal_list_btn",
    AGENDA: "agenda_btn",
    AGENDA_INFINITE: "agenda_infinite_btn",
    EXPANDABLE_CALENDAR: "expandable_calendar_btn",
    WEEK_CALENDAR: "week_calendar_btn",
    TIMELINE_CALENDAR: "timeline_calendar_btn",
    PLAYGROUND: "playground_btn",
  },
  calendars: {
    CONTAINER: "calendars",
    FIRST: "first_calendar",
    LAST: "last_calendar",
  },
  calendarList: { CONTAINER: "calendarList" },
  horizontalList: { CONTAINER: "horizontalList" },
  agenda: {
    CONTAINER: "agenda",
    ITEM: "item",
  },
  expandableCalendar: { CONTAINER: "expandableCalendar" },
  weekCalendar: { CONTAINER: "weekCalendar" },
};

const INITIAL_TIME = { hour: 12, minutes: 0 };
// import { testIDs } from '@/app/(onboarding)/index';
// import { renderHeader } from '@/app/(onboarding)/index';
// import { calendarRef } from '@/app/(onboarding)/index';
// import { onCalendarToggled } from '@/app/(onboarding)/index';

type Props = {};

const Calendar = (props: Props) => {
  const [selected, setSelected] = useState(initialDate);
  const marked = useRef(getMarkedDates());
  const theme = useRef(getTheme());
  const [eventsByDate, setEventsByDate] = useState<{
    [date: string]: Event[];
  }>({});

  const getDate = (count: number) => {
    const date = new Date(initialDate);
    const newDate = date.setDate(date.getDate() + count);
    return CalendarUtils.getCalendarDateString(newDate);
  };

  const calendarRef = useRef<{ toggleCalendarPosition: () => boolean }>(null);
  const rotation = useRef(new Animated.Value(0));
  const onDayPress = useCallback((day: DateData) => {
    console.log(day);
  }, []);

  const toggleCalendarExpansion = useCallback(() => {
    const isOpen = calendarRef.current?.toggleCalendarPosition();
    Animated.timing(rotation.current, {
      toValue: isOpen ? 1 : 0,
      duration: 200,
      useNativeDriver: true,
      easing: Easing.out(Easing.ease),
    }).start();
  }, []);

  const renderHeader = useCallback(
    (date?: Date) => {
      // const rotationInDegrees = rotation.current.interpolate({
      //   inputRange: [0, 1],
      //   outputRange: ["0deg", "-180deg"],
      // });
      return (
        <TouchableOpacity
          style={styles.header}
          onPress={toggleCalendarExpansion}
        >
          <Text style={styles.headerTitle}>
            {format(date ?? new Date(), "dd MMMM yyyy")}
          </Text>
          {/* <Animated.Image
            source={CHEVRON}
            style={{
              transform: [{ rotate: "90deg" }, { rotate: rotationInDegrees }],
            }}
          /> */}
        </TouchableOpacity>
      );
    },
    [toggleCalendarExpansion]
  );

  const onCalendarToggled = useCallback(
    (isOpen: boolean) => {
      rotation.current.setValue(isOpen ? 1 : 0);
    },
    [rotation]
  );

  return (
    <CalendarProvider date={format(new Date(), "yyyy-MM-dd")}>
      <ExpandableCalendar
        testID={testIDs.expandableCalendar.CONTAINER}
        renderHeader={renderHeader}
        ref={calendarRef}
        onCalendarToggled={onCalendarToggled}
        showWeekNumbers={false}
        // horizontal={false}
        // hideArrows
        // disablePan
        // hideKnob
        initialPosition={ExpandableCalendar.positions.CLOSED}
        calendarStyle={styles.calendar}
        // headerStyle={styles.header} // for horizontal only
        // disableWeekScroll
        theme={theme.current}
        // disableAllTouchEventsForDisabledDays
        firstDay={1}
        markedDates={marked.current}
        leftArrowImageSource={leftArrowIcon}
        rightArrowImageSource={rightArrowIcon}
        // animateScroll
        closeOnDayPress={false}
        calendarWidth={Dimensions.get("window").width - 20}
        // disablePan
        // style={{
        //   borderWidth: 1,
        //   borderColor: "red",
        //   width: "100%",
        // }}
        // style={{
        //   borderWidth: 1,
        //   borderColor: "red",
        //   width: "100%",
        // }}
      />
      {/* <Calendar
            testID={testIDs.calendars.FIRST}
            enableSwipeMonths
            current={initialDate}
            style={styles.calendar}
            onDayPress={onDayPress}
            markedDates={getMarkedDates()}
          /> */}
      <AgendaList
        className=" h-full w-full flex-1"
        sections={agendaItems}
        renderItem={({ item }) => <AgendaListItem item={item} />}
      />

      {/* <TimelineList
            events={eventsByDate}
            timelineProps={timelineProps}
            showNowIndicator
            // scrollToNow
            scrollToFirst
            initialTime={INITIAL_TIME}
          /> */}
    </CalendarProvider>
  );
};
const styles = StyleSheet.create({
  // switchContainer: {
  //   flexDirection: "row",
  //   margin: 10,
  //   alignItems: "center",
  // },
  // switchText: {
  //   margin: 10,
  //   fontSize: 16,
  // },
  // text: {
  //   textAlign: "center",
  //   padding: 10,
  //   backgroundColor: "lightgrey",
  //   fontSize: 16,
  // },
  // disabledText: {
  //   color: "grey",
  // },
  // defaultText: {
  //   color: "purple",
  // },
  // customCalendar: {
  //   height: 250,
  //   borderBottomWidth: 1,
  //   borderBottomColor: "lightgrey",
  // },
  // customDay: {
  //   textAlign: "center",
  // },
  // customHeader: {
  //   backgroundColor: "#FCC",
  //   flexDirection: "row",
  //   justifyContent: "space-around",
  //   marginHorizontal: -4,
  //   padding: 8,
  // },
  // customTitleContainer: {
  //   flexDirection: "row",
  //   alignItems: "center",
  //   padding: 10,
  // },
  // customTitle: {
  //   fontSize: 16,
  //   fontWeight: "bold",
  //   color: "#00BBF2",
  // },

  // from expandable calendar
  calendar: {
    paddingLeft: 20,
    paddingRight: 20,
    textAlign: "left",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 10,
  },
  headerTitle: {
    fontSize: 14,
    fontWeight: "bold",
    marginRight: 6,
    color: "#000",
  },
  section: {
    backgroundColor: lightThemeColor,
    color: "grey",
    textTransform: "capitalize",
  },
});

export default Calendar;

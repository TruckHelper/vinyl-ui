import type { MDXComponents } from 'mdx/types';

import AgreementItemDemo from '../docs/AgreementItemDemo';
import AddressFieldDemo from '../docs/AddressFieldDemo';
import Badge from '../docs/Badge';
import BadgeDemo from '../docs/BadgeDemo';
import BadgeSample from '../docs/BadgeSample';
import BottomActionsPreview from '../docs/BottomActionsPreview';
import CalendarDemo from '../docs/CalendarDemo';
import CalendarRangeDemo from '../docs/CalendarRangeDemo';
import Callout from '../docs/Callout';
import CaptionDemo from '../docs/CaptionDemo';
import CheckboxDemo from '../docs/CheckboxDemo';
import CodeBlock from '../docs/CodeBlock';
import ComboboxDemo from '../docs/ComboboxDemo';
import CustomPaginationDemo from '../docs/CustomPaginationDemo';
import DatePickerDemo from '../docs/DatePickerDemo';
import DateRangePickerDemo from '../docs/DateRangePickerDemo';
import EmptyStateDemo from '../docs/EmptyStateDemo';
import FieldGroupDemo from '../docs/FieldGroupDemo';
import FileUploadDemo, { SortedFileUploadDemo } from '../docs/FileUploadDemo';
import HelpTextDemo from '../docs/HelpTextDemo';
import HelpTextSample from '../docs/HelpTextSample';
import NewsCardGrid from '../docs/NewsCardGrid';
import PaginationDemo from '../docs/PaginationDemo';
import Palette from '../docs/Palette';
import PasswordFieldDemo from '../docs/PasswordFieldDemo';
import Preview from '../docs/Preview';
import ProcessDemo from '../docs/ProcessDemo';
import PropsTable from '../docs/PropsTable';
import ResultStateDemo from '../docs/ResultStateDemo';
import ScrollToTopButtonBehaviorDemo from '../docs/ScrollToTopButtonBehaviorDemo';
import ScrollToTopButtonDemo from '../docs/ScrollToTopButtonDemo';
import ScrollToTopButtonDisabledDemo from '../docs/ScrollToTopButtonDisabledDemo';
import ScrollToTopButtonThresholdDemo from '../docs/ScrollToTopButtonThresholdDemo';
import Section from '../docs/Section';
import SelectDemo from '../docs/SelectDemo';
import SelectorButtonDemo from '../docs/SelectorButtonDemo';
import Swatch from '../docs/Swatch';
import SwitchDemo from '../docs/SwitchDemo';
import SwitchSizeDemo from '../docs/SwitchSizeDemo';
import TableDemo from '../docs/TableDemo';
import TabsDemo from '../docs/TabsDemo';
import TextareaFieldDemo from '../docs/TextareaFieldDemo';
import TextFieldDemo from '../docs/TextFieldDemo';
import ToastCustomDemo from '../docs/ToastCustomDemo';
import ToastDemo from '../docs/ToastDemo';
import ToastDurationDemo from '../docs/ToastDurationDemo';
import ToastPlacementDemo from '../docs/ToastPlacementDemo';
import UnitFieldDemo from '../docs/UnitFieldDemo';
import VerificationCodeFieldDemo from '../docs/VerificationCodeFieldDemo';

import Code from './Code';

import A from './elements/A';
import Blockquote from './elements/Blockquote';
import H2 from './elements/H2';
import H3 from './elements/H3';
import H4 from './elements/H4';
import Hr from './elements/Hr';
import Li from './elements/Li';
import Ol from './elements/Ol';
import P from './elements/P';
import Table from './elements/Table';
import Td from './elements/Td';
import Th from './elements/Th';
import Ul from './elements/Ul';

const baseComponents: MDXComponents = {
  h2: H2,
  h3: H3,
  h4: H4,
  p: P,
  ul: Ul,
  ol: Ol,
  li: Li,
  a: A,
  code: Code,
  pre: CodeBlock,
  blockquote: Blockquote,
  hr: Hr,
  table: Table,
  th: Th,
  td: Td,
  Preview,
  PropsTable,
  ProcessDemo,
  BottomActionsPreview,
  CalendarDemo,
  CalendarRangeDemo,
  Callout,
  AddressFieldDemo,
  CaptionDemo,
  CheckboxDemo,
  AgreementItemDemo,
  ComboboxDemo,
  CustomPaginationDemo,
  DatePickerDemo,
  DateRangePickerDemo,
  EmptyStateDemo,
  FieldGroupDemo,
  FileUploadDemo,
  SortedFileUploadDemo,
  ResultStateDemo,
  HelpTextDemo,
  HelpTextSample,
  NewsCardGrid,
  Badge,
  BadgeDemo,
  BadgeSample,
  ScrollToTopButtonDemo,
  ScrollToTopButtonThresholdDemo,
  ScrollToTopButtonBehaviorDemo,
  ScrollToTopButtonDisabledDemo,
  Section,
  Swatch,
  PaginationDemo,
  Palette,
  PasswordFieldDemo,
  SelectDemo,
  SelectorButtonDemo,
  SwitchDemo,
  SwitchSizeDemo,
  TableDemo,
  TabsDemo,
  TextareaFieldDemo,
  TextFieldDemo,
  ToastDemo,
  ToastCustomDemo,
  ToastDurationDemo,
  ToastPlacementDemo,
  UnitFieldDemo,
  VerificationCodeFieldDemo,
  TypeTable: PropsTable,
};

export function getMDXComponents(components?: MDXComponents): MDXComponents {
  return {
    ...baseComponents,
    ...components,
  };
}

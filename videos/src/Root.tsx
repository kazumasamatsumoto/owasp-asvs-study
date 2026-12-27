import { Composition, Still } from 'remotion';
import { Thumbnail } from './parts/Thumbnail';
import { THUMBS } from './thumbs';
import { makeVideo } from './makeVideo';
import { makeShort, SHORT_H, SHORT_W } from './makeShort';
import { FPS } from './theme';
import { SCRIPT as SQLI } from './videos/sqlInjection/script';
import { SCENES as SQLI_SCENES } from './videos/sqlInjection/Scenes';
import sqliDurations from './videos/sqlInjection/durations.json';
import { SCRIPT as XSS } from './videos/xss/script';
import { SCENES as XSS_SCENES } from './videos/xss/Scenes';
import xssDurations from './videos/xss/durations.json';
import { SCRIPT as IDOR } from './videos/idor/script';
import { SCENES as IDOR_SCENES } from './videos/idor/Scenes';
import idorDurations from './videos/idor/durations.json';
import { SCRIPT as FU } from './videos/fileUpload/script';
import { SCENES as FU_SCENES } from './videos/fileUpload/Scenes';
import fuDurations from './videos/fileUpload/durations.json';
import { SCRIPT as PS } from './videos/passwordStorage/script';
import { SCENES as PS_SCENES } from './videos/passwordStorage/Scenes';
import psDurations from './videos/passwordStorage/durations.json';
import { SCRIPT as SF } from './videos/sessionFixation/script';
import { SCENES as SF_SCENES } from './videos/sessionFixation/Scenes';
import sfDurations from './videos/sessionFixation/durations.json';
import { SCRIPT as JWT } from './videos/jwtVerification/script';
import { SCENES as JWT_SCENES } from './videos/jwtVerification/Scenes';
import jwtDurations from './videos/jwtVerification/durations.json';
import { SCRIPT as SH } from './videos/securityHeaders/script';
import { SCENES as SH_SCENES } from './videos/securityHeaders/Scenes';
import shDurations from './videos/securityHeaders/durations.json';
import { SCRIPT as CSRF } from './videos/csrf/script';
import { SCENES as CSRF_SCENES } from './videos/csrf/Scenes';
import csrfDurations from './videos/csrf/durations.json';
import { SCRIPT as PT } from './videos/pathTraversal/script';
import { SCENES as PT_SCENES } from './videos/pathTraversal/Scenes';
import ptDurations from './videos/pathTraversal/durations.json';
import { SCRIPT as CI } from './videos/commandInjection/script';
import { SCENES as CI_SCENES } from './videos/commandInjection/Scenes';
import ciDurations from './videos/commandInjection/durations.json';
import { SCRIPT as SSRF } from './videos/ssrf/script';
import { SCENES as SSRF_SCENES } from './videos/ssrf/Scenes';
import ssrfDurations from './videos/ssrf/durations.json';
import { SCRIPT as DESER } from './videos/deserialization/script';
import { SCENES as DESER_SCENES } from './videos/deserialization/Scenes';
import deserDurations from './videos/deserialization/durations.json';
import { SCRIPT as MA } from './videos/missingAuthorization/script';
import { SCENES as MA_SCENES } from './videos/missingAuthorization/Scenes';
import maDurations from './videos/missingAuthorization/durations.json';
import { SCRIPT as CI2 } from './videos/codeInjection/script';
import { SCENES as CI2_SCENES } from './videos/codeInjection/Scenes';
import ci2Durations from './videos/codeInjection/durations.json';
import { SCRIPT as MAUTHN } from './videos/missingAuthentication/script';
import { SCENES as MAUTHN_SCENES } from './videos/missingAuthentication/Scenes';
import mauthnDurations from './videos/missingAuthentication/durations.json';
import { SCRIPT as RL } from './videos/rateLimit/script';
import { SCENES as RL_SCENES } from './videos/rateLimit/Scenes';
import rlDurations from './videos/rateLimit/durations.json';
import { SCRIPT as ED } from './videos/errorDisclosure/script';
import { SCENES as ED_SCENES } from './videos/errorDisclosure/Scenes';
import edDurations from './videos/errorDisclosure/durations.json';
import { SCRIPT as OPENREDIRECT } from './videos/openRedirect/script';
import { SCENES as OPENREDIRECT_SCENES } from './videos/openRedirect/Scenes';
import openRedirectDurations from './videos/openRedirect/durations.json';
import { SCRIPT as HARDCODEDCREDENTIALS } from './videos/hardcodedCredentials/script';
import { SCENES as HARDCODEDCREDENTIALS_SCENES } from './videos/hardcodedCredentials/Scenes';
import hardcodedCredentialsDurations from './videos/hardcodedCredentials/durations.json';
import { SCRIPT as XXE } from './videos/xxe/script';
import { SCENES as XXE_SCENES } from './videos/xxe/Scenes';
import xxeDurations from './videos/xxe/durations.json';
import { SCRIPT as MASSASSIGNMENT } from './videos/massAssignment/script';
import { SCENES as MASSASSIGNMENT_SCENES } from './videos/massAssignment/Scenes';
import massAssignmentDurations from './videos/massAssignment/durations.json';
import { SCRIPT as PREDICTABLERANDOM } from './videos/predictableRandom/script';
import { SCENES as PREDICTABLERANDOM_SCENES } from './videos/predictableRandom/Scenes';
import predictableRandomDurations from './videos/predictableRandom/durations.json';
import { SCRIPT as LOG4SHELL } from './videos/log4shell/script';
import { SCENES as LOG4SHELL_SCENES } from './videos/log4shell/Scenes';
import log4shellDurations from './videos/log4shell/durations.json';
import { SCRIPT as ASSESSMENTVSPENTEST } from './videos/assessmentVsPentest/script';
import { SCENES as ASSESSMENTVSPENTEST_SCENES } from './videos/assessmentVsPentest/Scenes';
import assessmentVsPentestDurations from './videos/assessmentVsPentest/durations.json';
import { SCRIPT as RACECONDITION } from './videos/raceCondition/script';
import { SCENES as RACECONDITION_SCENES } from './videos/raceCondition/Scenes';
import raceConditionDurations from './videos/raceCondition/durations.json';
import { SCRIPT as MOVEIT } from './videos/moveit/script';
import { SCENES as MOVEIT_SCENES } from './videos/moveit/Scenes';
import moveitDurations from './videos/moveit/durations.json';
import { SCRIPT as WEBASSESSMENTDAY } from './videos/webAssessmentDay/script';
import { SCENES as WEBASSESSMENTDAY_SCENES } from './videos/webAssessmentDay/Scenes';
import webAssessmentDayDurations from './videos/webAssessmentDay/durations.json';
import { SCRIPT as REDOS } from './videos/redos/script';
import { SCENES as REDOS_SCENES } from './videos/redos/Scenes';
import redosDurations from './videos/redos/durations.json';
import { SCRIPT as HEARTBLEED } from './videos/heartbleed/script';
import { SCENES as HEARTBLEED_SCENES } from './videos/heartbleed/Scenes';
import heartbleedDurations from './videos/heartbleed/durations.json';
import { SCRIPT as AUTOSCANNER } from './videos/autoScanner/script';
import { SCENES as AUTOSCANNER_SCENES } from './videos/autoScanner/Scenes';
import { SCRIPT as ASSESSMENTREPORT } from './videos/assessmentReport/script';
import { SCENES as ASSESSMENTREPORT_SCENES } from './videos/assessmentReport/Scenes';
import { SCRIPT as PROTOTYPEPOLLUTION } from './videos/prototypePollution/script';
import { SCENES as PROTOTYPEPOLLUTION_SCENES } from './videos/prototypePollution/Scenes';
import prototypePollutionDurations from './videos/prototypePollution/durations.json';
import { SCRIPT as STRUTS } from './videos/struts/script';
import { SCENES as STRUTS_SCENES } from './videos/struts/Scenes';
import strutsDurations from './videos/struts/durations.json';
import { SCRIPT as CLICKJACKING } from './videos/clickjacking/script';
import { SCENES as CLICKJACKING_SCENES } from './videos/clickjacking/Scenes';
import clickjackingDurations from './videos/clickjacking/durations.json';
import { SCRIPT as XZ_UTILS } from './videos/xzUtils/script';
import { SCENES as XZ_UTILS_SCENES } from './videos/xzUtils/Scenes';
import xzUtilsDurations from './videos/xzUtils/durations.json';
import { SCRIPT as SOURCE_CODE_SCAN } from './videos/sourceCodeScan/script';
import { SCENES as SOURCE_CODE_SCAN_SCENES } from './videos/sourceCodeScan/Scenes';
import sourceCodeScanDurations from './videos/sourceCodeScan/durations.json';
import { SCRIPT as LOG_SECRETS } from './videos/logSecrets/script';
import { SCENES as LOG_SECRETS_SCENES } from './videos/logSecrets/Scenes';
import logSecretsDurations from './videos/logSecrets/durations.json';
import { SCRIPT as CITRIX_BLEED } from './videos/citrixBleed/script';
import { SCENES as CITRIX_BLEED_SCENES } from './videos/citrixBleed/Scenes';
import citrixBleedDurations from './videos/citrixBleed/durations.json';
import { SCRIPT as SHELLSHOCK } from './videos/shellshock/script';
import { SCENES as SHELLSHOCK_SCENES } from './videos/shellshock/Scenes';
import shellshockDurations from './videos/shellshock/durations.json';
import { SCRIPT as DEPENDENCY_AUDIT } from './videos/dependencyAudit/script';
import { SCENES as DEPENDENCY_AUDIT_SCENES } from './videos/dependencyAudit/Scenes';
import dependencyAuditDurations from './videos/dependencyAudit/durations.json';
import { SCRIPT as COMMON_FINDINGS } from './videos/commonFindings/script';
import { SCENES as COMMON_FINDINGS_SCENES } from './videos/commonFindings/Scenes';
import commonFindingsDurations from './videos/commonFindings/durations.json';
import { SCRIPT as NEGATIVE_QUANTITY } from './videos/negativeQuantity/script';
import { SCENES as NEGATIVE_QUANTITY_SCENES } from './videos/negativeQuantity/Scenes';
import negativeQuantityDurations from './videos/negativeQuantity/durations.json';
import { SCRIPT as WEAK_CRYPTO } from './videos/weakCrypto/script';
import { SCENES as WEAK_CRYPTO_SCENES } from './videos/weakCrypto/Scenes';
import weakCryptoDurations from './videos/weakCrypto/durations.json';
import { SCRIPT as WRONG_CONDITION } from './videos/wrongCondition/script';
import { SCENES as WRONG_CONDITION_SCENES } from './videos/wrongCondition/Scenes';
import wrongConditionDurations from './videos/wrongCondition/durations.json';
import { SCRIPT as COMPRESSION_BOMB } from './videos/compressionBomb/script';
import { SCENES as COMPRESSION_BOMB_SCENES } from './videos/compressionBomb/Scenes';
import compressionBombDurations from './videos/compressionBomb/durations.json';
import { SCRIPT as EXCESS_DATA } from './videos/excessData/script';
import { SCRIPT as PASSWORD_RESET } from './videos/passwordReset/script';
import { SCENES as EXCESS_DATA_SCENES } from './videos/excessData/Scenes';
import { SCENES as PASSWORD_RESET_SCENES } from './videos/passwordReset/Scenes';
import excessDataDurations from './videos/excessData/durations.json';
import passwordResetDurations from './videos/passwordReset/durations.json';
import { SCRIPT as HEADER_INJECTION } from './videos/headerInjection/script';
import { SCENES as HEADER_INJECTION_SCENES } from './videos/headerInjection/Scenes';
import headerInjectionDurations from './videos/headerInjection/durations.json';
import { SCRIPT as NOSQL_INJECTION } from './videos/nosqlInjection/script';
import { SCENES as NOSQL_INJECTION_SCENES } from './videos/nosqlInjection/Scenes';
import nosqlInjectionDurations from './videos/nosqlInjection/durations.json';
import { SCRIPT as TEMPLATE_INJECTION } from './videos/templateInjection/script';
import { SCENES as TEMPLATE_INJECTION_SCENES } from './videos/templateInjection/Scenes';
import templateInjectionDurations from './videos/templateInjection/durations.json';
import { SCRIPT as CSV_INJECTION } from './videos/csvInjection/script';
import { SCENES as CSV_INJECTION_SCENES } from './videos/csvInjection/Scenes';
import csvInjectionDurations from './videos/csvInjection/durations.json';
import { SCRIPT as TIMING_ATTACK } from './videos/timingAttack/script';
import { SCENES as TIMING_ATTACK_SCENES } from './videos/timingAttack/Scenes';
import timingAttackDurations from './videos/timingAttack/durations.json';
import { SCRIPT as SCRIPT_INTEGRITY } from './videos/scriptIntegrity/script';
import { SCENES as SCRIPT_INTEGRITY_SCENES } from './videos/scriptIntegrity/Scenes';
import scriptIntegrityDurations from './videos/scriptIntegrity/durations.json';
import { SCRIPT as FORWARDED_IP } from './videos/forwardedIp/script';
import { SCENES as FORWARDED_IP_SCENES } from './videos/forwardedIp/Scenes';
import forwardedIpDurations from './videos/forwardedIp/durations.json';
import { SCRIPT as SHARED_CACHE } from './videos/sharedCache/script';
import { SCENES as SHARED_CACHE_SCENES } from './videos/sharedCache/Scenes';
import sharedCacheDurations from './videos/sharedCache/durations.json';
import { SCRIPT as WEBSOCKET_HIJACK } from './videos/websocketHijack/script';
import { SCENES as WEBSOCKET_HIJACK_SCENES } from './videos/websocketHijack/Scenes';
import websocketHijackDurations from './videos/websocketHijack/durations.json';
import { SCRIPT as REQUEST_SMUGGLING } from './videos/requestSmuggling/script';
import { SCENES as REQUEST_SMUGGLING_SCENES } from './videos/requestSmuggling/Scenes';
import requestSmugglingDurations from './videos/requestSmuggling/durations.json';
import { SCRIPT as CERTIFICATE_CHECK } from './videos/certificateCheck/script';
import { SCENES as CERTIFICATE_CHECK_SCENES } from './videos/certificateCheck/Scenes';
import certificateCheckDurations from './videos/certificateCheck/durations.json';
import { SCRIPT as SKIP_SECOND_STEP } from './videos/skipSecondStep/script';
import { SCENES as SKIP_SECOND_STEP_SCENES } from './videos/skipSecondStep/Scenes';
import skipSecondStepDurations from './videos/skipSecondStep/durations.json';
import { SCRIPT as CORS_REFLECT } from './videos/corsReflect/script';
import { SCENES as CORS_REFLECT_SCENES } from './videos/corsReflect/Scenes';
import corsReflectDurations from './videos/corsReflect/durations.json';
import { SCRIPT as EXPOSED_GIT } from './videos/exposedGit/script';
import { SCENES as EXPOSED_GIT_SCENES } from './videos/exposedGit/Scenes';
import exposedGitDurations from './videos/exposedGit/durations.json';
import { SCRIPT as ARGUMENT_INJECTION } from './videos/argumentInjection/script';
import { SCENES as ARGUMENT_INJECTION_SCENES } from './videos/argumentInjection/Scenes';
import argumentInjectionDurations from './videos/argumentInjection/durations.json';
import { SCRIPT as CASE_SENSITIVITY } from './videos/caseSensitivity/script';
import { SCRIPT as FAIL_OPEN } from './videos/failOpen/script';
import { SCENES as CASE_SENSITIVITY_SCENES } from './videos/caseSensitivity/Scenes';
import { SCENES as FAIL_OPEN_SCENES } from './videos/failOpen/Scenes';
import caseSensitivityDurations from './videos/caseSensitivity/durations.json';
import failOpenDurations from './videos/failOpen/durations.json';
import { SCRIPT as REPLAY_ATTACK } from './videos/replayAttack/script';
import { SCENES as REPLAY_ATTACK_SCENES } from './videos/replayAttack/Scenes';
import replayAttackDurations from './videos/replayAttack/durations.json';
import { SCRIPT as TRUSTED_COOKIE } from './videos/trustedCookie/script';
import { SCENES as TRUSTED_COOKIE_SCENES } from './videos/trustedCookie/Scenes';
import trustedCookieDurations from './videos/trustedCookie/durations.json';
import { SCRIPT as SYMLINK_ARCHIVE } from './videos/symlinkArchive/script';
import { SCENES as SYMLINK_ARCHIVE_SCENES } from './videos/symlinkArchive/Scenes';
import symlinkArchiveDurations from './videos/symlinkArchive/durations.json';
import { SCRIPT as PHOTO_LOCATION } from './videos/photoLocation/script';
import { SCENES as PHOTO_LOCATION_SCENES } from './videos/photoLocation/Scenes';
import photoLocationDurations from './videos/photoLocation/durations.json';
import { SCRIPT as HIDDEN_PRICE } from './videos/hiddenPrice/script';
import { SCENES as HIDDEN_PRICE_SCENES } from './videos/hiddenPrice/Scenes';
import hiddenPriceDurations from './videos/hiddenPrice/durations.json';
import { SCRIPT as SESSION_IN_URL } from './videos/sessionInUrl/script';
import { SCENES as SESSION_IN_URL_SCENES } from './videos/sessionInUrl/Scenes';
import sessionInUrlDurations from './videos/sessionInUrl/durations.json';
import { SCRIPT as PASSWORD_CHANGE } from './videos/passwordChange/script';
import { SCENES as PASSWORD_CHANGE_SCENES } from './videos/passwordChange/Scenes';
import passwordChangeDurations from './videos/passwordChange/durations.json';
import { SCRIPT as MEMBER_LOOKUP } from './videos/memberLookup/script';
import { SCENES as MEMBER_LOOKUP_SCENES } from './videos/memberLookup/Scenes';
import memberLookupDurations from './videos/memberLookup/durations.json';
import { SCRIPT as PLAIN_HTTP } from './videos/plainHttp/script';
import { SCENES as PLAIN_HTTP_SCENES } from './videos/plainHttp/Scenes';
import plainHttpDurations from './videos/plainHttp/durations.json';
import { SCRIPT as DEFAULT_PASSWORD } from './videos/defaultPassword/script';
import { SCENES as DEFAULT_PASSWORD_SCENES } from './videos/defaultPassword/Scenes';
import defaultPasswordDurations from './videos/defaultPassword/durations.json';
import { SCRIPT as ALTERNATE_NAME } from './videos/alternateName/script';
import { SCENES as ALTERNATE_NAME_SCENES } from './videos/alternateName/Scenes';
import alternateNameDurations from './videos/alternateName/durations.json';
import { SCRIPT as INTEGER_OVERFLOW } from './videos/integerOverflow/script';
import { SCRIPT as LDAP_INJECTION } from './videos/ldapInjection/script';
import { SCRIPT as UNLINKED_PAGE } from './videos/unlinkedPage/script';
import { SCRIPT as ONE_DRAW } from './videos/oneDraw/script';
import { SCRIPT as FAKE_NOTICE } from './videos/fakeNotice/script';
import { SCRIPT as FAKE_PHOTO } from './videos/fakePhoto/script';
import { SCRIPT as PROMPT_INJECTION } from './videos/promptInjection/script';
import { SCRIPT as LOOKALIKE_LINK } from './videos/lookalikeLink/script';
import { SCRIPT as FAKE_UPDATE } from './videos/fakeUpdate/script';
import { SCRIPT as INTERNAL_HEADER } from './videos/internalHeader/script';
import { SCRIPT as SAME_NAME } from './videos/sameName/script';
import { SCRIPT as MAIL_HEADER } from './videos/mailHeader/script';
import { SCRIPT as WINDOW_MESSAGE } from './videos/windowMessage/script';
import { SCRIPT as DNS_REBINDING } from './videos/dnsRebinding/script';
import { SCRIPT as PUBLIC_BUCKET } from './videos/publicBucket/script';
import { SCRIPT as REACT2SHELL } from './videos/react2shell/script';
import { SCRIPT as SOCIAL_LOGIN } from './videos/socialLogin/script';
import { SCRIPT as SMALL_TOTAL } from './videos/smallTotal/script';
import { SCRIPT as HASH_LOGIN } from './videos/hashLogin/script';
import { SCRIPT as SHARED_MEMO } from './videos/sharedMemo/script';
import { SCRIPT as FLIP_COOKIE } from './videos/flipCookie/script';
import { SCRIPT as TINY_EXCHANGE } from './videos/tinyExchange/script';
import { SCRIPT as SILENT_ALARM } from './videos/silentAlarm/script';
import { SCRIPT as OLD_SIGNPOST } from './videos/oldSignpost/script';
import { SCRIPT as BACK_BUTTON } from './videos/backButton/script';
import { SCRIPT as KEEPS_GOING } from './videos/keepsGoing/script';
import { SCRIPT as TWO_ROOMS } from './videos/twoRooms/script';
import { SCRIPT as SECRET_SURVEY } from './videos/secretSurvey/script';
import { SCRIPT as LOCKED_OUT } from './videos/lockedOut/script';
import { SCRIPT as POISONED_CACHE } from './videos/poisonedCache/script';
import { SCRIPT as SMS_BILL } from './videos/smsBill/script';
import { SCRIPT as TEST_CODE } from './videos/testCode/script';
import { SCRIPT as HALF_READ } from './videos/halfRead/script';
import { SCRIPT as CHECK_IN_PAGE } from './videos/checkInPage/script';
import { SCRIPT as FROM_LINE } from './videos/fromLine/script';
import { SCRIPT as CUT_ONCE } from './videos/cutOnce/script';
import { SCRIPT as UNREAD_REPLY } from './videos/unreadReply/script';
import { SCRIPT as SEARCH_PEEK } from './videos/searchPeek/script';
import { SCRIPT as NAME_ANSWER } from './videos/nameAnswer/script';
import { SCRIPT as SHORT_LINK } from './videos/shortLink/script';
import { SCRIPT as UNRETURNED_PEN } from './videos/unreturnedPen/script';
import { SCRIPT as TO_EVERYONE } from './videos/toEveryone/script';
import { SCRIPT as REPLY_FOREVER } from './videos/replyForever/script';
import { SCRIPT as REUSED_NUMBER } from './videos/reusedNumber/script';
import { SCRIPT as OPENED_EARLY } from './videos/openedEarly/script';
import { SCRIPT as CUT_OFF_ADDRESS } from './videos/cutOffAddress/script';
import { SCRIPT as SAME_JUICE } from './videos/sameJuice/script';
import { SCRIPT as LONG_NAME } from './videos/longName/script';
import { SCRIPT as SAME_WEIGHT } from './videos/sameWeight/script';
import { SCRIPT as FAR_RULER } from './videos/farRuler/script';
import { SCRIPT as OPENED_DOOR } from './videos/openedDoor/script';
import { SCRIPT as SAME_BIRTHDAY } from './videos/sameBirthday/script';
import { SCRIPT as OPEN_CURTAIN } from './videos/openCurtain/script';
import { SCRIPT as SCISSORS_TAPE } from './videos/scissorsTape/script';
import { SCRIPT as ROUND_SHELF } from './videos/roundShelf/script';
import { SCRIPT as NESTED_DOLLS } from './videos/nestedDolls/script';
import { SCRIPT as ZERO_STATIONS } from './videos/zeroStations/script';
import { SCRIPT as FIVE_FINGERS } from './videos/fiveFingers/script';
import { SCRIPT as COPY_MACHINE } from './videos/copyMachine/script';
import { SCRIPT as OCTOPUS_TAXI } from './videos/octopusTaxi/script';
import { SCRIPT as FULL_DOORBELL } from './videos/fullDoorbell/script';
import { SCRIPT as SAME_SHELF } from './videos/sameShelf/script';
import { SCRIPT as SAME_CLOSET } from './videos/sameCloset/script';
import { SCRIPT as SPARE_KEY } from './videos/spareKey/script';
import { SCRIPT as MAILED_PASSWORD } from './videos/mailedPassword/script';
import { SCRIPT as OBEDIENT_WAITER } from './videos/obedientWaiter/script';
import { SCRIPT as ANY_PAPER } from './videos/anyPaper/script';
import { SCRIPT as CANCEL_BUYS } from './videos/cancelBuys/script';
import { SCRIPT as DEAD_SWITCH } from './videos/deadSwitch/script';
import { SCRIPT as TWO_CARDS } from './videos/twoCards/script';
import { SCRIPT as SAME_PAPER } from './videos/samePaper/script';
import { SCRIPT as EARLY_EXIT } from './videos/earlyExit/script';
import { SCRIPT as UNWIPED_BOARD } from './videos/unwipedBoard/script';
import { SCRIPT as BOTH_WRONG } from './videos/bothWrong/script';
import { SCRIPT as RED_SLIP } from './videos/redSlip/script';
import { SCRIPT as TWO_SPELLINGS } from './videos/twoSpellings/script';
import { SCRIPT as OBEYED_LETTER } from './videos/obeyedLetter/script';
import { SCRIPT as PURPLE_YEN } from './videos/purpleYen/script';
import { SCRIPT as JOKER_CARD } from './videos/jokerCard/script';
import { SCRIPT as COMMA_NAME } from './videos/commaName/script';
import { SCRIPT as ONE_CARD } from './videos/oneCard/script';
import { SCRIPT as KIMONO_SIGN } from './videos/kimonoSign/script';
import { SCRIPT as ZERO_SLICES } from './videos/zeroSlices/script';
import { SCRIPT as PARROT_RETURN } from './videos/parrotReturn/script';
import { SCRIPT as BEEF_TAG } from './videos/beefTag/script';
import { SCRIPT as OCCUPIED_SIGN } from './videos/occupiedSign/script';
import { SCRIPT as COOK_FIRST } from './videos/cookFirst/script';
import { SCRIPT as POLITE_GOAT } from './videos/politeGoat/script';
import { SCRIPT as TANUKI_SHOULDERS } from './videos/tanukiShoulders/script';
import { SCRIPT as HAMSTER_SEEDS } from './videos/hamsterSeeds/script';
import { SCRIPT as FOX_COURIER } from './videos/foxCourier/script';
import { SCRIPT as CROW_INVITE } from './videos/crowInvite/script';
import { SCRIPT as MISSING_PAGE } from './videos/missingPage/script';
import { SCRIPT as ELEPHANT_ERRAND } from './videos/elephantErrand/script';
import { SCRIPT as KITCHEN_DOOR } from './videos/kitchenDoor/script';
import { SCRIPT as OTTER_FRAME } from './videos/otterFrame/script';
import { SCRIPT as HEDGEHOG_GATE } from './videos/hedgehogGate/script';
import { SCRIPT as OWL_BASKET } from './videos/owlBasket/script';
import { SCRIPT as HERMIT_PLATE } from './videos/hermitPlate/script';
import { SCENES as INTEGER_OVERFLOW_SCENES } from './videos/integerOverflow/Scenes';
import { SCENES as LDAP_INJECTION_SCENES } from './videos/ldapInjection/Scenes';
import { SCENES as UNLINKED_PAGE_SCENES } from './videos/unlinkedPage/Scenes';
import { SCENES as ONE_DRAW_SCENES } from './videos/oneDraw/Scenes';
import { SCENES as FAKE_NOTICE_SCENES } from './videos/fakeNotice/Scenes';
import { SCENES as FAKE_PHOTO_SCENES } from './videos/fakePhoto/Scenes';
import { SCENES as PROMPT_INJECTION_SCENES } from './videos/promptInjection/Scenes';
import { SCENES as LOOKALIKE_LINK_SCENES } from './videos/lookalikeLink/Scenes';
import { SCENES as FAKE_UPDATE_SCENES } from './videos/fakeUpdate/Scenes';
import { SCENES as INTERNAL_HEADER_SCENES } from './videos/internalHeader/Scenes';
import { SCENES as SAME_NAME_SCENES } from './videos/sameName/Scenes';
import { SCENES as MAIL_HEADER_SCENES } from './videos/mailHeader/Scenes';
import { SCENES as WINDOW_MESSAGE_SCENES } from './videos/windowMessage/Scenes';
import { SCENES as DNS_REBINDING_SCENES } from './videos/dnsRebinding/Scenes';
import { SCENES as PUBLIC_BUCKET_SCENES } from './videos/publicBucket/Scenes';
import { SCENES as REACT2SHELL_SCENES } from './videos/react2shell/Scenes';
import { SCENES as SOCIAL_LOGIN_SCENES } from './videos/socialLogin/Scenes';
import { SCENES as SMALL_TOTAL_SCENES } from './videos/smallTotal/Scenes';
import { SCENES as HASH_LOGIN_SCENES } from './videos/hashLogin/Scenes';
import { SCENES as SHARED_MEMO_SCENES } from './videos/sharedMemo/Scenes';
import { SCENES as FLIP_COOKIE_SCENES } from './videos/flipCookie/Scenes';
import { SCENES as TINY_EXCHANGE_SCENES } from './videos/tinyExchange/Scenes';
import { SCENES as SILENT_ALARM_SCENES } from './videos/silentAlarm/Scenes';
import { SCENES as OLD_SIGNPOST_SCENES } from './videos/oldSignpost/Scenes';
import { SCENES as BACK_BUTTON_SCENES } from './videos/backButton/Scenes';
import { SCENES as KEEPS_GOING_SCENES } from './videos/keepsGoing/Scenes';
import { SCENES as TWO_ROOMS_SCENES } from './videos/twoRooms/Scenes';
import { SCENES as SECRET_SURVEY_SCENES } from './videos/secretSurvey/Scenes';
import { SCENES as LOCKED_OUT_SCENES } from './videos/lockedOut/Scenes';
import { SCENES as POISONED_CACHE_SCENES } from './videos/poisonedCache/Scenes';
import { SCENES as SMS_BILL_SCENES } from './videos/smsBill/Scenes';
import { SCENES as TEST_CODE_SCENES } from './videos/testCode/Scenes';
import { SCENES as HALF_READ_SCENES } from './videos/halfRead/Scenes';
import { SCENES as CHECK_IN_PAGE_SCENES } from './videos/checkInPage/Scenes';
import { SCENES as FROM_LINE_SCENES } from './videos/fromLine/Scenes';
import { SCENES as CUT_ONCE_SCENES } from './videos/cutOnce/Scenes';
import { SCENES as UNREAD_REPLY_SCENES } from './videos/unreadReply/Scenes';
import { SCENES as SEARCH_PEEK_SCENES } from './videos/searchPeek/Scenes';
import { SCENES as NAME_ANSWER_SCENES } from './videos/nameAnswer/Scenes';
import { SCENES as SHORT_LINK_SCENES } from './videos/shortLink/Scenes';
import { SCENES as UNRETURNED_PEN_SCENES } from './videos/unreturnedPen/Scenes';
import { SCENES as TO_EVERYONE_SCENES } from './videos/toEveryone/Scenes';
import { SCENES as REPLY_FOREVER_SCENES } from './videos/replyForever/Scenes';
import { SCENES as REUSED_NUMBER_SCENES } from './videos/reusedNumber/Scenes';
import { SCENES as OPENED_EARLY_SCENES } from './videos/openedEarly/Scenes';
import { SCENES as CUT_OFF_ADDRESS_SCENES } from './videos/cutOffAddress/Scenes';
import { SCENES as SAME_JUICE_SCENES } from './videos/sameJuice/Scenes';
import { SCENES as LONG_NAME_SCENES } from './videos/longName/Scenes';
import { SCENES as SAME_WEIGHT_SCENES } from './videos/sameWeight/Scenes';
import { SCENES as FAR_RULER_SCENES } from './videos/farRuler/Scenes';
import { SCENES as OPENED_DOOR_SCENES } from './videos/openedDoor/Scenes';
import { SCENES as SAME_BIRTHDAY_SCENES } from './videos/sameBirthday/Scenes';
import { SCENES as OPEN_CURTAIN_SCENES } from './videos/openCurtain/Scenes';
import { SCENES as SCISSORS_TAPE_SCENES } from './videos/scissorsTape/Scenes';
import { SCENES as ROUND_SHELF_SCENES } from './videos/roundShelf/Scenes';
import { SCENES as NESTED_DOLLS_SCENES } from './videos/nestedDolls/Scenes';
import { SCENES as ZERO_STATIONS_SCENES } from './videos/zeroStations/Scenes';
import { SCENES as FIVE_FINGERS_SCENES } from './videos/fiveFingers/Scenes';
import { SCENES as COPY_MACHINE_SCENES } from './videos/copyMachine/Scenes';
import { SCENES as OCTOPUS_TAXI_SCENES } from './videos/octopusTaxi/Scenes';
import { SCENES as FULL_DOORBELL_SCENES } from './videos/fullDoorbell/Scenes';
import { SCENES as SAME_SHELF_SCENES } from './videos/sameShelf/Scenes';
import { SCENES as SAME_CLOSET_SCENES } from './videos/sameCloset/Scenes';
import { SCENES as SPARE_KEY_SCENES } from './videos/spareKey/Scenes';
import { SCENES as MAILED_PASSWORD_SCENES } from './videos/mailedPassword/Scenes';
import { SCENES as OBEDIENT_WAITER_SCENES } from './videos/obedientWaiter/Scenes';
import { SCENES as ANY_PAPER_SCENES } from './videos/anyPaper/Scenes';
import { SCENES as CANCEL_BUYS_SCENES } from './videos/cancelBuys/Scenes';
import { SCENES as DEAD_SWITCH_SCENES } from './videos/deadSwitch/Scenes';
import { SCENES as TWO_CARDS_SCENES } from './videos/twoCards/Scenes';
import { SCENES as SAME_PAPER_SCENES } from './videos/samePaper/Scenes';
import { SCENES as EARLY_EXIT_SCENES } from './videos/earlyExit/Scenes';
import { SCENES as UNWIPED_BOARD_SCENES } from './videos/unwipedBoard/Scenes';
import { SCENES as BOTH_WRONG_SCENES } from './videos/bothWrong/Scenes';
import { SCENES as RED_SLIP_SCENES } from './videos/redSlip/Scenes';
import { SCENES as TWO_SPELLINGS_SCENES } from './videos/twoSpellings/Scenes';
import { SCENES as OBEYED_LETTER_SCENES } from './videos/obeyedLetter/Scenes';
import { SCENES as PURPLE_YEN_SCENES } from './videos/purpleYen/Scenes';
import { SCENES as JOKER_CARD_SCENES } from './videos/jokerCard/Scenes';
import { SCENES as COMMA_NAME_SCENES } from './videos/commaName/Scenes';
import { SCENES as ONE_CARD_SCENES } from './videos/oneCard/Scenes';
import { SCENES as KIMONO_SIGN_SCENES } from './videos/kimonoSign/Scenes';
import { SCENES as ZERO_SLICES_SCENES } from './videos/zeroSlices/Scenes';
import { SCENES as PARROT_RETURN_SCENES } from './videos/parrotReturn/Scenes';
import { SCENES as BEEF_TAG_SCENES } from './videos/beefTag/Scenes';
import { SCENES as OCCUPIED_SIGN_SCENES } from './videos/occupiedSign/Scenes';
import { SCENES as COOK_FIRST_SCENES } from './videos/cookFirst/Scenes';
import { SCENES as POLITE_GOAT_SCENES } from './videos/politeGoat/Scenes';
import { SCENES as TANUKI_SHOULDERS_SCENES } from './videos/tanukiShoulders/Scenes';
import { SCENES as HAMSTER_SEEDS_SCENES } from './videos/hamsterSeeds/Scenes';
import { SCENES as FOX_COURIER_SCENES } from './videos/foxCourier/Scenes';
import { SCENES as CROW_INVITE_SCENES } from './videos/crowInvite/Scenes';
import { SCENES as MISSING_PAGE_SCENES } from './videos/missingPage/Scenes';
import { SCENES as ELEPHANT_ERRAND_SCENES } from './videos/elephantErrand/Scenes';
import { SCENES as KITCHEN_DOOR_SCENES } from './videos/kitchenDoor/Scenes';
import { SCENES as OTTER_FRAME_SCENES } from './videos/otterFrame/Scenes';
import { SCENES as HEDGEHOG_GATE_SCENES } from './videos/hedgehogGate/Scenes';
import { SCENES as OWL_BASKET_SCENES } from './videos/owlBasket/Scenes';
import { SCENES as HERMIT_PLATE_SCENES } from './videos/hermitPlate/Scenes';
import integerOverflowDurations from './videos/integerOverflow/durations.json';
import ldapInjectionDurations from './videos/ldapInjection/durations.json';
import unlinkedPageDurations from './videos/unlinkedPage/durations.json';
import oneDrawDurations from './videos/oneDraw/durations.json';
import fakeNoticeDurations from './videos/fakeNotice/durations.json';
import fakePhotoDurations from './videos/fakePhoto/durations.json';
import promptInjectionDurations from './videos/promptInjection/durations.json';
import lookalikeLinkDurations from './videos/lookalikeLink/durations.json';
import fakeUpdateDurations from './videos/fakeUpdate/durations.json';
import internalHeaderDurations from './videos/internalHeader/durations.json';
import sameNameDurations from './videos/sameName/durations.json';
import mailHeaderDurations from './videos/mailHeader/durations.json';
import windowMessageDurations from './videos/windowMessage/durations.json';
import dnsRebindingDurations from './videos/dnsRebinding/durations.json';
import publicBucketDurations from './videos/publicBucket/durations.json';
import react2shellDurations from './videos/react2shell/durations.json';
import socialLoginDurations from './videos/socialLogin/durations.json';
import smallTotalDurations from './videos/smallTotal/durations.json';
import hashLoginDurations from './videos/hashLogin/durations.json';
import sharedMemoDurations from './videos/sharedMemo/durations.json';
import flipCookieDurations from './videos/flipCookie/durations.json';
import tinyExchangeDurations from './videos/tinyExchange/durations.json';
import silentAlarmDurations from './videos/silentAlarm/durations.json';
import oldSignpostDurations from './videos/oldSignpost/durations.json';
import backButtonDurations from './videos/backButton/durations.json';
import keepsGoingDurations from './videos/keepsGoing/durations.json';
import twoRoomsDurations from './videos/twoRooms/durations.json';
import secretSurveyDurations from './videos/secretSurvey/durations.json';
import lockedOutDurations from './videos/lockedOut/durations.json';
import poisonedCacheDurations from './videos/poisonedCache/durations.json';
import smsBillDurations from './videos/smsBill/durations.json';
import testCodeDurations from './videos/testCode/durations.json';
import halfReadDurations from './videos/halfRead/durations.json';
import checkInPageDurations from './videos/checkInPage/durations.json';
import fromLineDurations from './videos/fromLine/durations.json';
import cutOnceDurations from './videos/cutOnce/durations.json';
import unreadReplyDurations from './videos/unreadReply/durations.json';
import searchPeekDurations from './videos/searchPeek/durations.json';
import nameAnswerDurations from './videos/nameAnswer/durations.json';
import shortLinkDurations from './videos/shortLink/durations.json';
import unreturnedPenDurations from './videos/unreturnedPen/durations.json';
import toEveryoneDurations from './videos/toEveryone/durations.json';
import replyForeverDurations from './videos/replyForever/durations.json';
import reusedNumberDurations from './videos/reusedNumber/durations.json';
import openedEarlyDurations from './videos/openedEarly/durations.json';
import cutOffAddressDurations from './videos/cutOffAddress/durations.json';
import sameJuiceDurations from './videos/sameJuice/durations.json';
import longNameDurations from './videos/longName/durations.json';
import sameWeightDurations from './videos/sameWeight/durations.json';
import farRulerDurations from './videos/farRuler/durations.json';
import openedDoorDurations from './videos/openedDoor/durations.json';
import sameBirthdayDurations from './videos/sameBirthday/durations.json';
import openCurtainDurations from './videos/openCurtain/durations.json';
import scissorsTapeDurations from './videos/scissorsTape/durations.json';
import roundShelfDurations from './videos/roundShelf/durations.json';
import nestedDollsDurations from './videos/nestedDolls/durations.json';
import zeroStationsDurations from './videos/zeroStations/durations.json';
import fiveFingersDurations from './videos/fiveFingers/durations.json';
import copyMachineDurations from './videos/copyMachine/durations.json';
import octopusTaxiDurations from './videos/octopusTaxi/durations.json';
import fullDoorbellDurations from './videos/fullDoorbell/durations.json';
import sameShelfDurations from './videos/sameShelf/durations.json';
import sameClosetDurations from './videos/sameCloset/durations.json';
import spareKeyDurations from './videos/spareKey/durations.json';
import mailedPasswordDurations from './videos/mailedPassword/durations.json';
import obedientWaiterDurations from './videos/obedientWaiter/durations.json';
import anyPaperDurations from './videos/anyPaper/durations.json';
import cancelBuysDurations from './videos/cancelBuys/durations.json';
import deadSwitchDurations from './videos/deadSwitch/durations.json';
import twoCardsDurations from './videos/twoCards/durations.json';
import samePaperDurations from './videos/samePaper/durations.json';
import earlyExitDurations from './videos/earlyExit/durations.json';
import unwipedBoardDurations from './videos/unwipedBoard/durations.json';
import bothWrongDurations from './videos/bothWrong/durations.json';
import redSlipDurations from './videos/redSlip/durations.json';
import twoSpellingsDurations from './videos/twoSpellings/durations.json';
import obeyedLetterDurations from './videos/obeyedLetter/durations.json';
import purpleYenDurations from './videos/purpleYen/durations.json';
import jokerCardDurations from './videos/jokerCard/durations.json';
import commaNameDurations from './videos/commaName/durations.json';
import oneCardDurations from './videos/oneCard/durations.json';
import kimonoSignDurations from './videos/kimonoSign/durations.json';
import zeroSlicesDurations from './videos/zeroSlices/durations.json';
import parrotReturnDurations from './videos/parrotReturn/durations.json';
import beefTagDurations from './videos/beefTag/durations.json';
import occupiedSignDurations from './videos/occupiedSign/durations.json';
import cookFirstDurations from './videos/cookFirst/durations.json';
import politeGoatDurations from './videos/politeGoat/durations.json';
import tanukiShouldersDurations from './videos/tanukiShoulders/durations.json';
import hamsterSeedsDurations from './videos/hamsterSeeds/durations.json';
import foxCourierDurations from './videos/foxCourier/durations.json';
import crowInviteDurations from './videos/crowInvite/durations.json';
import missingPageDurations from './videos/missingPage/durations.json';
import elephantErrandDurations from './videos/elephantErrand/durations.json';
import kitchenDoorDurations from './videos/kitchenDoor/durations.json';
import otterFrameDurations from './videos/otterFrame/durations.json';
import hedgehogGateDurations from './videos/hedgehogGate/durations.json';
import owlBasketDurations from './videos/owlBasket/durations.json';
import hermitPlateDurations from './videos/hermitPlate/durations.json';
import { SCRIPT as SESSION_EXPIRATION } from './videos/sessionExpiration/script';
import { SCENES as SESSION_EXPIRATION_SCENES } from './videos/sessionExpiration/Scenes';
import sessionExpirationDurations from './videos/sessionExpiration/durations.json';
import { SCRIPT as LOG_INJECTION } from './videos/logInjection/script';
import { SCENES as LOG_INJECTION_SCENES } from './videos/logInjection/Scenes';
import logInjectionDurations from './videos/logInjection/durations.json';
import autoScannerDurations from './videos/autoScanner/durations.json';
import assessmentReportDurations from './videos/assessmentReport/durations.json';

const credit = 'VOICEVOX:青山龍星';
const sqli = makeVideo('sqlInjection', SQLI, SQLI_SCENES, sqliDurations, { credit });
const xss = makeVideo('xss', XSS, XSS_SCENES, xssDurations, { credit });
const idor = makeVideo('idor', IDOR, IDOR_SCENES, idorDurations, { credit });
const fu = makeVideo('fileUpload', FU, FU_SCENES, fuDurations, { credit });
// ショート: 本編の場面と声から、60 秒以内に収まる行だけを選ぶ
const fuShort = makeShort('fileUpload', FU, ['hook', 'attack', 'why1', 'fixRec', 'recap'], FU_SCENES, fuDurations, {
  title: '危険なファイルのアップロード',
  tag: 'CWE-434',
  end: '実際の事件とクイズは本編で',
  credit,
});
const ps = makeVideo('passwordStorage', PS, PS_SCENES, psDurations, { credit });
const sf = makeVideo('sessionFixation', SF, SF_SCENES, sfDurations, { credit });
const jwt = makeVideo('jwtVerification', JWT, JWT_SCENES, jwtDurations, { credit });
const sh = makeVideo('securityHeaders', SH, SH_SCENES, shDurations, { credit });
const csrf = makeVideo('csrf', CSRF, CSRF_SCENES, csrfDurations, { credit });
const pt = makeVideo('pathTraversal', PT, PT_SCENES, ptDurations, { credit });
const ci = makeVideo('commandInjection', CI, CI_SCENES, ciDurations, { credit });
const ssrf = makeVideo('ssrf', SSRF, SSRF_SCENES, ssrfDurations, { credit });
const deser = makeVideo('deserialization', DESER, DESER_SCENES, deserDurations, { credit });
const ma = makeVideo('missingAuthorization', MA, MA_SCENES, maDurations, { credit });
const ci2 = makeVideo('codeInjection', CI2, CI2_SCENES, ci2Durations, { credit });
const mauthn = makeVideo('missingAuthentication', MAUTHN, MAUTHN_SCENES, mauthnDurations, { credit });
const rl = makeVideo('rateLimit', RL, RL_SCENES, rlDurations, { credit });
const ed = makeVideo('errorDisclosure', ED, ED_SCENES, edDurations, { credit });
const openRedirect = makeVideo('openRedirect', OPENREDIRECT, OPENREDIRECT_SCENES, openRedirectDurations, { credit });
const hardcodedCredentials = makeVideo('hardcodedCredentials', HARDCODEDCREDENTIALS, HARDCODEDCREDENTIALS_SCENES, hardcodedCredentialsDurations, { credit });
const xxe = makeVideo('xxe', XXE, XXE_SCENES, xxeDurations, { credit });
const massAssignment = makeVideo('massAssignment', MASSASSIGNMENT, MASSASSIGNMENT_SCENES, massAssignmentDurations, { credit });
const predictableRandom = makeVideo('predictableRandom', PREDICTABLERANDOM, PREDICTABLERANDOM_SCENES, predictableRandomDurations, { credit });
const log4shell = makeVideo('log4shell', LOG4SHELL, LOG4SHELL_SCENES, log4shellDurations, { credit });
const assessmentVsPentest = makeVideo('assessmentVsPentest', ASSESSMENTVSPENTEST, ASSESSMENTVSPENTEST_SCENES, assessmentVsPentestDurations, { credit });
const raceCondition = makeVideo('raceCondition', RACECONDITION, RACECONDITION_SCENES, raceConditionDurations, { credit });
const moveit = makeVideo('moveit', MOVEIT, MOVEIT_SCENES, moveitDurations, { credit });
const webAssessmentDay = makeVideo('webAssessmentDay', WEBASSESSMENTDAY, WEBASSESSMENTDAY_SCENES, webAssessmentDayDurations, { credit });
const redos = makeVideo('redos', REDOS, REDOS_SCENES, redosDurations, { credit });
const heartbleed = makeVideo('heartbleed', HEARTBLEED, HEARTBLEED_SCENES, heartbleedDurations, { credit });
const autoScanner = makeVideo('autoScanner', AUTOSCANNER, AUTOSCANNER_SCENES, autoScannerDurations, { credit });
const assessmentReport = makeVideo('assessmentReport', ASSESSMENTREPORT, ASSESSMENTREPORT_SCENES, assessmentReportDurations, { credit });
const prototypePollution = makeVideo('prototypePollution', PROTOTYPEPOLLUTION, PROTOTYPEPOLLUTION_SCENES, prototypePollutionDurations, { credit });
const struts = makeVideo('struts', STRUTS, STRUTS_SCENES, strutsDurations, { credit });
const clickjacking = makeVideo('clickjacking', CLICKJACKING, CLICKJACKING_SCENES, clickjackingDurations, { credit });
const xzUtils = makeVideo('xzUtils', XZ_UTILS, XZ_UTILS_SCENES, xzUtilsDurations, { credit });
const sourceCodeScan = makeVideo('sourceCodeScan', SOURCE_CODE_SCAN, SOURCE_CODE_SCAN_SCENES, sourceCodeScanDurations, { credit });
const logSecrets = makeVideo('logSecrets', LOG_SECRETS, LOG_SECRETS_SCENES, logSecretsDurations, { credit });
const citrixBleed = makeVideo('citrixBleed', CITRIX_BLEED, CITRIX_BLEED_SCENES, citrixBleedDurations, { credit });
const shellshock = makeVideo('shellshock', SHELLSHOCK, SHELLSHOCK_SCENES, shellshockDurations, { credit });
const dependencyAudit = makeVideo('dependencyAudit', DEPENDENCY_AUDIT, DEPENDENCY_AUDIT_SCENES, dependencyAuditDurations, { credit });
const commonFindings = makeVideo('commonFindings', COMMON_FINDINGS, COMMON_FINDINGS_SCENES, commonFindingsDurations, { credit });
const negativeQuantity = makeVideo('negativeQuantity', NEGATIVE_QUANTITY, NEGATIVE_QUANTITY_SCENES, negativeQuantityDurations, { credit });
const weakCrypto = makeVideo('weakCrypto', WEAK_CRYPTO, WEAK_CRYPTO_SCENES, weakCryptoDurations, { credit });
const wrongCondition = makeVideo('wrongCondition', WRONG_CONDITION, WRONG_CONDITION_SCENES, wrongConditionDurations, { credit });
const compressionBomb = makeVideo('compressionBomb', COMPRESSION_BOMB, COMPRESSION_BOMB_SCENES, compressionBombDurations, { credit });
const excessData = makeVideo('excessData', EXCESS_DATA, EXCESS_DATA_SCENES, excessDataDurations, { credit });
const passwordReset = makeVideo('passwordReset', PASSWORD_RESET, PASSWORD_RESET_SCENES, passwordResetDurations, { credit });
const headerInjection = makeVideo('headerInjection', HEADER_INJECTION, HEADER_INJECTION_SCENES, headerInjectionDurations, { credit });
const nosqlInjection = makeVideo('nosqlInjection', NOSQL_INJECTION, NOSQL_INJECTION_SCENES, nosqlInjectionDurations, { credit });
const templateInjection = makeVideo('templateInjection', TEMPLATE_INJECTION, TEMPLATE_INJECTION_SCENES, templateInjectionDurations, { credit });
const csvInjection = makeVideo('csvInjection', CSV_INJECTION, CSV_INJECTION_SCENES, csvInjectionDurations, { credit });
const timingAttack = makeVideo('timingAttack', TIMING_ATTACK, TIMING_ATTACK_SCENES, timingAttackDurations, { credit });
const scriptIntegrity = makeVideo('scriptIntegrity', SCRIPT_INTEGRITY, SCRIPT_INTEGRITY_SCENES, scriptIntegrityDurations, { credit });
const forwardedIp = makeVideo('forwardedIp', FORWARDED_IP, FORWARDED_IP_SCENES, forwardedIpDurations, { credit });
const sharedCache = makeVideo('sharedCache', SHARED_CACHE, SHARED_CACHE_SCENES, sharedCacheDurations, { credit });
const websocketHijack = makeVideo('websocketHijack', WEBSOCKET_HIJACK, WEBSOCKET_HIJACK_SCENES, websocketHijackDurations, { credit });
const requestSmuggling = makeVideo('requestSmuggling', REQUEST_SMUGGLING, REQUEST_SMUGGLING_SCENES, requestSmugglingDurations, { credit });
const certificateCheck = makeVideo('certificateCheck', CERTIFICATE_CHECK, CERTIFICATE_CHECK_SCENES, certificateCheckDurations, { credit });
const skipSecondStep = makeVideo('skipSecondStep', SKIP_SECOND_STEP, SKIP_SECOND_STEP_SCENES, skipSecondStepDurations, { credit });
const corsReflect = makeVideo('corsReflect', CORS_REFLECT, CORS_REFLECT_SCENES, corsReflectDurations, { credit });
const exposedGit = makeVideo('exposedGit', EXPOSED_GIT, EXPOSED_GIT_SCENES, exposedGitDurations, { credit });
const argumentInjection = makeVideo('argumentInjection', ARGUMENT_INJECTION, ARGUMENT_INJECTION_SCENES, argumentInjectionDurations, { credit });
const caseSensitivity = makeVideo('caseSensitivity', CASE_SENSITIVITY, CASE_SENSITIVITY_SCENES, caseSensitivityDurations, { credit });
const failOpen = makeVideo('failOpen', FAIL_OPEN, FAIL_OPEN_SCENES, failOpenDurations, { credit });
const replayAttack = makeVideo('replayAttack', REPLAY_ATTACK, REPLAY_ATTACK_SCENES, replayAttackDurations, { credit });
const trustedCookie = makeVideo('trustedCookie', TRUSTED_COOKIE, TRUSTED_COOKIE_SCENES, trustedCookieDurations, { credit });
const symlinkArchive = makeVideo('symlinkArchive', SYMLINK_ARCHIVE, SYMLINK_ARCHIVE_SCENES, symlinkArchiveDurations, { credit });
const photoLocation = makeVideo('photoLocation', PHOTO_LOCATION, PHOTO_LOCATION_SCENES, photoLocationDurations, { credit });
const hiddenPrice = makeVideo('hiddenPrice', HIDDEN_PRICE, HIDDEN_PRICE_SCENES, hiddenPriceDurations, { credit });
const sessionInUrl = makeVideo('sessionInUrl', SESSION_IN_URL, SESSION_IN_URL_SCENES, sessionInUrlDurations, { credit });
const passwordChange = makeVideo('passwordChange', PASSWORD_CHANGE, PASSWORD_CHANGE_SCENES, passwordChangeDurations, { credit });
const memberLookup = makeVideo('memberLookup', MEMBER_LOOKUP, MEMBER_LOOKUP_SCENES, memberLookupDurations, { credit });
const plainHttp = makeVideo('plainHttp', PLAIN_HTTP, PLAIN_HTTP_SCENES, plainHttpDurations, { credit });
const defaultPassword = makeVideo('defaultPassword', DEFAULT_PASSWORD, DEFAULT_PASSWORD_SCENES, defaultPasswordDurations, { credit });
const alternateName = makeVideo('alternateName', ALTERNATE_NAME, ALTERNATE_NAME_SCENES, alternateNameDurations, { credit });
const integerOverflow = makeVideo('integerOverflow', INTEGER_OVERFLOW, INTEGER_OVERFLOW_SCENES, integerOverflowDurations, { credit });
const ldapInjection = makeVideo('ldapInjection', LDAP_INJECTION, LDAP_INJECTION_SCENES, ldapInjectionDurations, { credit });
const unlinkedPage = makeVideo('unlinkedPage', UNLINKED_PAGE, UNLINKED_PAGE_SCENES, unlinkedPageDurations, { credit });
const oneDraw = makeVideo('oneDraw', ONE_DRAW, ONE_DRAW_SCENES, oneDrawDurations, { credit });
const fakeNotice = makeVideo('fakeNotice', FAKE_NOTICE, FAKE_NOTICE_SCENES, fakeNoticeDurations, { credit });
const fakePhoto = makeVideo('fakePhoto', FAKE_PHOTO, FAKE_PHOTO_SCENES, fakePhotoDurations, { credit });
const promptInjection = makeVideo('promptInjection', PROMPT_INJECTION, PROMPT_INJECTION_SCENES, promptInjectionDurations, { credit });
const lookalikeLink = makeVideo('lookalikeLink', LOOKALIKE_LINK, LOOKALIKE_LINK_SCENES, lookalikeLinkDurations, { credit });
const fakeUpdate = makeVideo('fakeUpdate', FAKE_UPDATE, FAKE_UPDATE_SCENES, fakeUpdateDurations, { credit });
const internalHeader = makeVideo('internalHeader', INTERNAL_HEADER, INTERNAL_HEADER_SCENES, internalHeaderDurations, { credit });
const sameName = makeVideo('sameName', SAME_NAME, SAME_NAME_SCENES, sameNameDurations, { credit });
const mailHeader = makeVideo('mailHeader', MAIL_HEADER, MAIL_HEADER_SCENES, mailHeaderDurations, { credit });
const windowMessage = makeVideo('windowMessage', WINDOW_MESSAGE, WINDOW_MESSAGE_SCENES, windowMessageDurations, { credit });
const dnsRebinding = makeVideo('dnsRebinding', DNS_REBINDING, DNS_REBINDING_SCENES, dnsRebindingDurations, { credit });
const publicBucket = makeVideo('publicBucket', PUBLIC_BUCKET, PUBLIC_BUCKET_SCENES, publicBucketDurations, { credit });
const react2shell = makeVideo('react2shell', REACT2SHELL, REACT2SHELL_SCENES, react2shellDurations, { credit });
const socialLogin = makeVideo('socialLogin', SOCIAL_LOGIN, SOCIAL_LOGIN_SCENES, socialLoginDurations, { credit });
const smallTotal = makeVideo('smallTotal', SMALL_TOTAL, SMALL_TOTAL_SCENES, smallTotalDurations, { credit });
const hashLogin = makeVideo('hashLogin', HASH_LOGIN, HASH_LOGIN_SCENES, hashLoginDurations, { credit });
const sharedMemo = makeVideo('sharedMemo', SHARED_MEMO, SHARED_MEMO_SCENES, sharedMemoDurations, { credit });
const flipCookie = makeVideo('flipCookie', FLIP_COOKIE, FLIP_COOKIE_SCENES, flipCookieDurations, { credit });
const tinyExchange = makeVideo('tinyExchange', TINY_EXCHANGE, TINY_EXCHANGE_SCENES, tinyExchangeDurations, { credit });
const silentAlarm = makeVideo('silentAlarm', SILENT_ALARM, SILENT_ALARM_SCENES, silentAlarmDurations, { credit });
const oldSignpost = makeVideo('oldSignpost', OLD_SIGNPOST, OLD_SIGNPOST_SCENES, oldSignpostDurations, { credit });
const backButton = makeVideo('backButton', BACK_BUTTON, BACK_BUTTON_SCENES, backButtonDurations, { credit });
const keepsGoing = makeVideo('keepsGoing', KEEPS_GOING, KEEPS_GOING_SCENES, keepsGoingDurations, { credit });
const twoRooms = makeVideo('twoRooms', TWO_ROOMS, TWO_ROOMS_SCENES, twoRoomsDurations, { credit });
const secretSurvey = makeVideo('secretSurvey', SECRET_SURVEY, SECRET_SURVEY_SCENES, secretSurveyDurations, { credit });
const lockedOut = makeVideo('lockedOut', LOCKED_OUT, LOCKED_OUT_SCENES, lockedOutDurations, { credit });
const poisonedCache = makeVideo('poisonedCache', POISONED_CACHE, POISONED_CACHE_SCENES, poisonedCacheDurations, { credit });
const smsBill = makeVideo('smsBill', SMS_BILL, SMS_BILL_SCENES, smsBillDurations, { credit });
const testCode = makeVideo('testCode', TEST_CODE, TEST_CODE_SCENES, testCodeDurations, { credit });
const halfRead = makeVideo('halfRead', HALF_READ, HALF_READ_SCENES, halfReadDurations, { credit });
const checkInPage = makeVideo('checkInPage', CHECK_IN_PAGE, CHECK_IN_PAGE_SCENES, checkInPageDurations, { credit });
const fromLine = makeVideo('fromLine', FROM_LINE, FROM_LINE_SCENES, fromLineDurations, { credit });
const cutOnce = makeVideo('cutOnce', CUT_ONCE, CUT_ONCE_SCENES, cutOnceDurations, { credit });
const unreadReply = makeVideo('unreadReply', UNREAD_REPLY, UNREAD_REPLY_SCENES, unreadReplyDurations, { credit });
const searchPeek = makeVideo('searchPeek', SEARCH_PEEK, SEARCH_PEEK_SCENES, searchPeekDurations, { credit });
const nameAnswer = makeVideo('nameAnswer', NAME_ANSWER, NAME_ANSWER_SCENES, nameAnswerDurations, { credit });
const shortLink = makeVideo('shortLink', SHORT_LINK, SHORT_LINK_SCENES, shortLinkDurations, { credit });
const unreturnedPen = makeVideo('unreturnedPen', UNRETURNED_PEN, UNRETURNED_PEN_SCENES, unreturnedPenDurations, { credit });
const toEveryone = makeVideo('toEveryone', TO_EVERYONE, TO_EVERYONE_SCENES, toEveryoneDurations, { credit });
const replyForever = makeVideo('replyForever', REPLY_FOREVER, REPLY_FOREVER_SCENES, replyForeverDurations, { credit });
const reusedNumber = makeVideo('reusedNumber', REUSED_NUMBER, REUSED_NUMBER_SCENES, reusedNumberDurations, { credit });
const openedEarly = makeVideo('openedEarly', OPENED_EARLY, OPENED_EARLY_SCENES, openedEarlyDurations, { credit });
const cutOffAddress = makeVideo('cutOffAddress', CUT_OFF_ADDRESS, CUT_OFF_ADDRESS_SCENES, cutOffAddressDurations, { credit });
const sameJuice = makeVideo('sameJuice', SAME_JUICE, SAME_JUICE_SCENES, sameJuiceDurations, { credit });
const longName = makeVideo('longName', LONG_NAME, LONG_NAME_SCENES, longNameDurations, { credit });
const sameWeight = makeVideo('sameWeight', SAME_WEIGHT, SAME_WEIGHT_SCENES, sameWeightDurations, { credit });
const farRuler = makeVideo('farRuler', FAR_RULER, FAR_RULER_SCENES, farRulerDurations, { credit });
const openedDoor = makeVideo('openedDoor', OPENED_DOOR, OPENED_DOOR_SCENES, openedDoorDurations, { credit });
const sameBirthday = makeVideo('sameBirthday', SAME_BIRTHDAY, SAME_BIRTHDAY_SCENES, sameBirthdayDurations, { credit });
const openCurtain = makeVideo('openCurtain', OPEN_CURTAIN, OPEN_CURTAIN_SCENES, openCurtainDurations, { credit });
const scissorsTape = makeVideo('scissorsTape', SCISSORS_TAPE, SCISSORS_TAPE_SCENES, scissorsTapeDurations, { credit });
const roundShelf = makeVideo('roundShelf', ROUND_SHELF, ROUND_SHELF_SCENES, roundShelfDurations, { credit });
const nestedDolls = makeVideo('nestedDolls', NESTED_DOLLS, NESTED_DOLLS_SCENES, nestedDollsDurations, { credit });
const zeroStations = makeVideo('zeroStations', ZERO_STATIONS, ZERO_STATIONS_SCENES, zeroStationsDurations, { credit });
const fiveFingers = makeVideo('fiveFingers', FIVE_FINGERS, FIVE_FINGERS_SCENES, fiveFingersDurations, { credit });
const copyMachine = makeVideo('copyMachine', COPY_MACHINE, COPY_MACHINE_SCENES, copyMachineDurations, { credit });
const octopusTaxi = makeVideo('octopusTaxi', OCTOPUS_TAXI, OCTOPUS_TAXI_SCENES, octopusTaxiDurations, { credit });
const fullDoorbell = makeVideo('fullDoorbell', FULL_DOORBELL, FULL_DOORBELL_SCENES, fullDoorbellDurations, { credit });
const sameShelf = makeVideo('sameShelf', SAME_SHELF, SAME_SHELF_SCENES, sameShelfDurations, { credit });
const sameCloset = makeVideo('sameCloset', SAME_CLOSET, SAME_CLOSET_SCENES, sameClosetDurations, { credit });
const spareKey = makeVideo('spareKey', SPARE_KEY, SPARE_KEY_SCENES, spareKeyDurations, { credit });
const mailedPassword = makeVideo('mailedPassword', MAILED_PASSWORD, MAILED_PASSWORD_SCENES, mailedPasswordDurations, { credit });
const obedientWaiter = makeVideo('obedientWaiter', OBEDIENT_WAITER, OBEDIENT_WAITER_SCENES, obedientWaiterDurations, { credit });
const anyPaper = makeVideo('anyPaper', ANY_PAPER, ANY_PAPER_SCENES, anyPaperDurations, { credit });
const cancelBuys = makeVideo('cancelBuys', CANCEL_BUYS, CANCEL_BUYS_SCENES, cancelBuysDurations, { credit });
const deadSwitch = makeVideo('deadSwitch', DEAD_SWITCH, DEAD_SWITCH_SCENES, deadSwitchDurations, { credit });
const twoCards = makeVideo('twoCards', TWO_CARDS, TWO_CARDS_SCENES, twoCardsDurations, { credit });
const samePaper = makeVideo('samePaper', SAME_PAPER, SAME_PAPER_SCENES, samePaperDurations, { credit });
const earlyExit = makeVideo('earlyExit', EARLY_EXIT, EARLY_EXIT_SCENES, earlyExitDurations, { credit });
const unwipedBoard = makeVideo('unwipedBoard', UNWIPED_BOARD, UNWIPED_BOARD_SCENES, unwipedBoardDurations, { credit });
const bothWrong = makeVideo('bothWrong', BOTH_WRONG, BOTH_WRONG_SCENES, bothWrongDurations, { credit });
const redSlip = makeVideo('redSlip', RED_SLIP, RED_SLIP_SCENES, redSlipDurations, { credit });
const twoSpellings = makeVideo('twoSpellings', TWO_SPELLINGS, TWO_SPELLINGS_SCENES, twoSpellingsDurations, { credit });
const obeyedLetter = makeVideo('obeyedLetter', OBEYED_LETTER, OBEYED_LETTER_SCENES, obeyedLetterDurations, { credit });
const purpleYen = makeVideo('purpleYen', PURPLE_YEN, PURPLE_YEN_SCENES, purpleYenDurations, { credit });
const jokerCard = makeVideo('jokerCard', JOKER_CARD, JOKER_CARD_SCENES, jokerCardDurations, { credit });
const commaName = makeVideo('commaName', COMMA_NAME, COMMA_NAME_SCENES, commaNameDurations, { credit });
const oneCard = makeVideo('oneCard', ONE_CARD, ONE_CARD_SCENES, oneCardDurations, { credit });
const kimonoSign = makeVideo('kimonoSign', KIMONO_SIGN, KIMONO_SIGN_SCENES, kimonoSignDurations, { credit });
const zeroSlices = makeVideo('zeroSlices', ZERO_SLICES, ZERO_SLICES_SCENES, zeroSlicesDurations, { credit });
const parrotReturn = makeVideo('parrotReturn', PARROT_RETURN, PARROT_RETURN_SCENES, parrotReturnDurations, { credit });
const beefTag = makeVideo('beefTag', BEEF_TAG, BEEF_TAG_SCENES, beefTagDurations, { credit });
const occupiedSign = makeVideo('occupiedSign', OCCUPIED_SIGN, OCCUPIED_SIGN_SCENES, occupiedSignDurations, { credit });
const cookFirst = makeVideo('cookFirst', COOK_FIRST, COOK_FIRST_SCENES, cookFirstDurations, { credit });
const politeGoat = makeVideo('politeGoat', POLITE_GOAT, POLITE_GOAT_SCENES, politeGoatDurations, { credit });
const tanukiShoulders = makeVideo('tanukiShoulders', TANUKI_SHOULDERS, TANUKI_SHOULDERS_SCENES, tanukiShouldersDurations, { credit });
const hamsterSeeds = makeVideo('hamsterSeeds', HAMSTER_SEEDS, HAMSTER_SEEDS_SCENES, hamsterSeedsDurations, { credit });
const foxCourier = makeVideo('foxCourier', FOX_COURIER, FOX_COURIER_SCENES, foxCourierDurations, { credit });
const crowInvite = makeVideo('crowInvite', CROW_INVITE, CROW_INVITE_SCENES, crowInviteDurations, { credit });
const missingPage = makeVideo('missingPage', MISSING_PAGE, MISSING_PAGE_SCENES, missingPageDurations, { credit });
const elephantErrand = makeVideo('elephantErrand', ELEPHANT_ERRAND, ELEPHANT_ERRAND_SCENES, elephantErrandDurations, { credit });
const kitchenDoor = makeVideo('kitchenDoor', KITCHEN_DOOR, KITCHEN_DOOR_SCENES, kitchenDoorDurations, { credit });
const otterFrame = makeVideo('otterFrame', OTTER_FRAME, OTTER_FRAME_SCENES, otterFrameDurations, { credit });
const hedgehogGate = makeVideo('hedgehogGate', HEDGEHOG_GATE, HEDGEHOG_GATE_SCENES, hedgehogGateDurations, { credit });
const owlBasket = makeVideo('owlBasket', OWL_BASKET, OWL_BASKET_SCENES, owlBasketDurations, { credit });
const hermitPlate = makeVideo('hermitPlate', HERMIT_PLATE, HERMIT_PLATE_SCENES, hermitPlateDurations, { credit });
const sessionExpiration = makeVideo('sessionExpiration', SESSION_EXPIRATION, SESSION_EXPIRATION_SCENES, sessionExpirationDurations, { credit });
const logInjection = makeVideo('logInjection', LOG_INJECTION, LOG_INJECTION_SCENES, logInjectionDurations, { credit });

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="SqlInjection" component={sqli.Video} durationInFrames={sqli.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="Xss" component={xss.Video} durationInFrames={xss.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="Idor" component={idor.Video} durationInFrames={idor.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="FileUpload" component={fu.Video} durationInFrames={fu.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="SessionFixation" component={sf.Video} durationInFrames={sf.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="JwtVerification" component={jwt.Video} durationInFrames={jwt.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="SecurityHeaders" component={sh.Video} durationInFrames={sh.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="PasswordStorage" component={ps.Video} durationInFrames={ps.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="FileUploadShort" component={fuShort.Video} durationInFrames={fuShort.frames} fps={FPS} width={SHORT_W} height={SHORT_H} />
    <Composition id="Csrf" component={csrf.Video} durationInFrames={csrf.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="PathTraversal" component={pt.Video} durationInFrames={pt.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="CommandInjection" component={ci.Video} durationInFrames={ci.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="Ssrf" component={ssrf.Video} durationInFrames={ssrf.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="Deserialization" component={deser.Video} durationInFrames={deser.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="MissingAuthorization" component={ma.Video} durationInFrames={ma.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="CodeInjection" component={ci2.Video} durationInFrames={ci2.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="MissingAuthentication" component={mauthn.Video} durationInFrames={mauthn.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="RateLimit" component={rl.Video} durationInFrames={rl.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="ErrorDisclosure" component={ed.Video} durationInFrames={ed.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="OpenRedirect" component={openRedirect.Video} durationInFrames={openRedirect.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="HardcodedCredentials" component={hardcodedCredentials.Video} durationInFrames={hardcodedCredentials.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="Xxe" component={xxe.Video} durationInFrames={xxe.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="MassAssignment" component={massAssignment.Video} durationInFrames={massAssignment.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="PredictableRandom" component={predictableRandom.Video} durationInFrames={predictableRandom.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="Log4shell" component={log4shell.Video} durationInFrames={log4shell.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="AssessmentVsPentest" component={assessmentVsPentest.Video} durationInFrames={assessmentVsPentest.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="RaceCondition" component={raceCondition.Video} durationInFrames={raceCondition.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="Moveit" component={moveit.Video} durationInFrames={moveit.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="WebAssessmentDay" component={webAssessmentDay.Video} durationInFrames={webAssessmentDay.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="Redos" component={redos.Video} durationInFrames={redos.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="Heartbleed" component={heartbleed.Video} durationInFrames={heartbleed.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="AutoScanner" component={autoScanner.Video} durationInFrames={autoScanner.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="AssessmentReport" component={assessmentReport.Video} durationInFrames={assessmentReport.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="PrototypePollution" component={prototypePollution.Video} durationInFrames={prototypePollution.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="Struts" component={struts.Video} durationInFrames={struts.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="Clickjacking" component={clickjacking.Video} durationInFrames={clickjacking.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="XzUtils" component={xzUtils.Video} durationInFrames={xzUtils.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="SourceCodeScan" component={sourceCodeScan.Video} durationInFrames={sourceCodeScan.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="LogSecrets" component={logSecrets.Video} durationInFrames={logSecrets.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="CitrixBleed" component={citrixBleed.Video} durationInFrames={citrixBleed.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="Shellshock" component={shellshock.Video} durationInFrames={shellshock.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="DependencyAudit" component={dependencyAudit.Video} durationInFrames={dependencyAudit.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="CommonFindings" component={commonFindings.Video} durationInFrames={commonFindings.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="NegativeQuantity" component={negativeQuantity.Video} durationInFrames={negativeQuantity.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="WeakCrypto" component={weakCrypto.Video} durationInFrames={weakCrypto.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="WrongCondition" component={wrongCondition.Video} durationInFrames={wrongCondition.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="CompressionBomb" component={compressionBomb.Video} durationInFrames={compressionBomb.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="ExcessData" component={excessData.Video} durationInFrames={excessData.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="PasswordReset" component={passwordReset.Video} durationInFrames={passwordReset.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="HeaderInjection" component={headerInjection.Video} durationInFrames={headerInjection.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="NosqlInjection" component={nosqlInjection.Video} durationInFrames={nosqlInjection.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="TemplateInjection" component={templateInjection.Video} durationInFrames={templateInjection.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="CsvInjection" component={csvInjection.Video} durationInFrames={csvInjection.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="TimingAttack" component={timingAttack.Video} durationInFrames={timingAttack.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="ScriptIntegrity" component={scriptIntegrity.Video} durationInFrames={scriptIntegrity.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="ForwardedIp" component={forwardedIp.Video} durationInFrames={forwardedIp.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="SharedCache" component={sharedCache.Video} durationInFrames={sharedCache.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="WebsocketHijack" component={websocketHijack.Video} durationInFrames={websocketHijack.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="RequestSmuggling" component={requestSmuggling.Video} durationInFrames={requestSmuggling.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="CertificateCheck" component={certificateCheck.Video} durationInFrames={certificateCheck.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="SkipSecondStep" component={skipSecondStep.Video} durationInFrames={skipSecondStep.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="CorsReflect" component={corsReflect.Video} durationInFrames={corsReflect.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="ExposedGit" component={exposedGit.Video} durationInFrames={exposedGit.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="ArgumentInjection" component={argumentInjection.Video} durationInFrames={argumentInjection.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="CaseSensitivity" component={caseSensitivity.Video} durationInFrames={caseSensitivity.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="FailOpen" component={failOpen.Video} durationInFrames={failOpen.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="ReplayAttack" component={replayAttack.Video} durationInFrames={replayAttack.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="TrustedCookie" component={trustedCookie.Video} durationInFrames={trustedCookie.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="SymlinkArchive" component={symlinkArchive.Video} durationInFrames={symlinkArchive.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="PhotoLocation" component={photoLocation.Video} durationInFrames={photoLocation.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="HiddenPrice" component={hiddenPrice.Video} durationInFrames={hiddenPrice.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="SessionInUrl" component={sessionInUrl.Video} durationInFrames={sessionInUrl.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="PasswordChange" component={passwordChange.Video} durationInFrames={passwordChange.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="MemberLookup" component={memberLookup.Video} durationInFrames={memberLookup.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="PlainHttp" component={plainHttp.Video} durationInFrames={plainHttp.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="DefaultPassword" component={defaultPassword.Video} durationInFrames={defaultPassword.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="AlternateName" component={alternateName.Video} durationInFrames={alternateName.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="IntegerOverflow" component={integerOverflow.Video} durationInFrames={integerOverflow.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="LdapInjection" component={ldapInjection.Video} durationInFrames={ldapInjection.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="UnlinkedPage" component={unlinkedPage.Video} durationInFrames={unlinkedPage.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="OneDraw" component={oneDraw.Video} durationInFrames={oneDraw.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="FakeNotice" component={fakeNotice.Video} durationInFrames={fakeNotice.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="FakePhoto" component={fakePhoto.Video} durationInFrames={fakePhoto.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="PromptInjection" component={promptInjection.Video} durationInFrames={promptInjection.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="LookalikeLink" component={lookalikeLink.Video} durationInFrames={lookalikeLink.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="FakeUpdate" component={fakeUpdate.Video} durationInFrames={fakeUpdate.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="InternalHeader" component={internalHeader.Video} durationInFrames={internalHeader.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="SameName" component={sameName.Video} durationInFrames={sameName.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="MailHeader" component={mailHeader.Video} durationInFrames={mailHeader.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="WindowMessage" component={windowMessage.Video} durationInFrames={windowMessage.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="DnsRebinding" component={dnsRebinding.Video} durationInFrames={dnsRebinding.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="PublicBucket" component={publicBucket.Video} durationInFrames={publicBucket.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="React2Shell" component={react2shell.Video} durationInFrames={react2shell.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="SocialLogin" component={socialLogin.Video} durationInFrames={socialLogin.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="SmallTotal" component={smallTotal.Video} durationInFrames={smallTotal.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="HashLogin" component={hashLogin.Video} durationInFrames={hashLogin.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="SharedMemo" component={sharedMemo.Video} durationInFrames={sharedMemo.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="FlipCookie" component={flipCookie.Video} durationInFrames={flipCookie.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="TinyExchange" component={tinyExchange.Video} durationInFrames={tinyExchange.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="SilentAlarm" component={silentAlarm.Video} durationInFrames={silentAlarm.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="OldSignpost" component={oldSignpost.Video} durationInFrames={oldSignpost.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="BackButton" component={backButton.Video} durationInFrames={backButton.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="KeepsGoing" component={keepsGoing.Video} durationInFrames={keepsGoing.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="TwoRooms" component={twoRooms.Video} durationInFrames={twoRooms.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="SecretSurvey" component={secretSurvey.Video} durationInFrames={secretSurvey.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="LockedOut" component={lockedOut.Video} durationInFrames={lockedOut.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="PoisonedCache" component={poisonedCache.Video} durationInFrames={poisonedCache.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="SmsBill" component={smsBill.Video} durationInFrames={smsBill.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="TestCode" component={testCode.Video} durationInFrames={testCode.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="HalfRead" component={halfRead.Video} durationInFrames={halfRead.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="CheckInPage" component={checkInPage.Video} durationInFrames={checkInPage.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="FromLine" component={fromLine.Video} durationInFrames={fromLine.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="CutOnce" component={cutOnce.Video} durationInFrames={cutOnce.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="UnreadReply" component={unreadReply.Video} durationInFrames={unreadReply.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="SearchPeek" component={searchPeek.Video} durationInFrames={searchPeek.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="NameAnswer" component={nameAnswer.Video} durationInFrames={nameAnswer.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="ShortLink" component={shortLink.Video} durationInFrames={shortLink.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="UnreturnedPen" component={unreturnedPen.Video} durationInFrames={unreturnedPen.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="ToEveryone" component={toEveryone.Video} durationInFrames={toEveryone.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="ReplyForever" component={replyForever.Video} durationInFrames={replyForever.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="ReusedNumber" component={reusedNumber.Video} durationInFrames={reusedNumber.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="OpenedEarly" component={openedEarly.Video} durationInFrames={openedEarly.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="CutOffAddress" component={cutOffAddress.Video} durationInFrames={cutOffAddress.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="SameJuice" component={sameJuice.Video} durationInFrames={sameJuice.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="LongName" component={longName.Video} durationInFrames={longName.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="SameWeight" component={sameWeight.Video} durationInFrames={sameWeight.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="FarRuler" component={farRuler.Video} durationInFrames={farRuler.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="OpenedDoor" component={openedDoor.Video} durationInFrames={openedDoor.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="SameBirthday" component={sameBirthday.Video} durationInFrames={sameBirthday.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="OpenCurtain" component={openCurtain.Video} durationInFrames={openCurtain.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="ScissorsTape" component={scissorsTape.Video} durationInFrames={scissorsTape.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="RoundShelf" component={roundShelf.Video} durationInFrames={roundShelf.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="NestedDolls" component={nestedDolls.Video} durationInFrames={nestedDolls.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="ZeroStations" component={zeroStations.Video} durationInFrames={zeroStations.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="FiveFingers" component={fiveFingers.Video} durationInFrames={fiveFingers.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="CopyMachine" component={copyMachine.Video} durationInFrames={copyMachine.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="OctopusTaxi" component={octopusTaxi.Video} durationInFrames={octopusTaxi.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="FullDoorbell" component={fullDoorbell.Video} durationInFrames={fullDoorbell.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="SameShelf" component={sameShelf.Video} durationInFrames={sameShelf.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="SameCloset" component={sameCloset.Video} durationInFrames={sameCloset.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="SpareKey" component={spareKey.Video} durationInFrames={spareKey.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="MailedPassword" component={mailedPassword.Video} durationInFrames={mailedPassword.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="ObedientWaiter" component={obedientWaiter.Video} durationInFrames={obedientWaiter.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="AnyPaper" component={anyPaper.Video} durationInFrames={anyPaper.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="CancelBuys" component={cancelBuys.Video} durationInFrames={cancelBuys.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="DeadSwitch" component={deadSwitch.Video} durationInFrames={deadSwitch.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="TwoCards" component={twoCards.Video} durationInFrames={twoCards.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="SamePaper" component={samePaper.Video} durationInFrames={samePaper.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="EarlyExit" component={earlyExit.Video} durationInFrames={earlyExit.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="UnwipedBoard" component={unwipedBoard.Video} durationInFrames={unwipedBoard.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="BothWrong" component={bothWrong.Video} durationInFrames={bothWrong.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="RedSlip" component={redSlip.Video} durationInFrames={redSlip.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="TwoSpellings" component={twoSpellings.Video} durationInFrames={twoSpellings.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="ObeyedLetter" component={obeyedLetter.Video} durationInFrames={obeyedLetter.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="PurpleYen" component={purpleYen.Video} durationInFrames={purpleYen.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="JokerCard" component={jokerCard.Video} durationInFrames={jokerCard.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="CommaName" component={commaName.Video} durationInFrames={commaName.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="OneCard" component={oneCard.Video} durationInFrames={oneCard.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="KimonoSign" component={kimonoSign.Video} durationInFrames={kimonoSign.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="ZeroSlices" component={zeroSlices.Video} durationInFrames={zeroSlices.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="ParrotReturn" component={parrotReturn.Video} durationInFrames={parrotReturn.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="BeefTag" component={beefTag.Video} durationInFrames={beefTag.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="OccupiedSign" component={occupiedSign.Video} durationInFrames={occupiedSign.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="CookFirst" component={cookFirst.Video} durationInFrames={cookFirst.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="PoliteGoat" component={politeGoat.Video} durationInFrames={politeGoat.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="TanukiShoulders" component={tanukiShoulders.Video} durationInFrames={tanukiShoulders.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="HamsterSeeds" component={hamsterSeeds.Video} durationInFrames={hamsterSeeds.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="FoxCourier" component={foxCourier.Video} durationInFrames={foxCourier.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="CrowInvite" component={crowInvite.Video} durationInFrames={crowInvite.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="MissingPage" component={missingPage.Video} durationInFrames={missingPage.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="ElephantErrand" component={elephantErrand.Video} durationInFrames={elephantErrand.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="KitchenDoor" component={kitchenDoor.Video} durationInFrames={kitchenDoor.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="OtterFrame" component={otterFrame.Video} durationInFrames={otterFrame.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="HedgehogGate" component={hedgehogGate.Video} durationInFrames={hedgehogGate.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="OwlBasket" component={owlBasket.Video} durationInFrames={owlBasket.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="HermitPlate" component={hermitPlate.Video} durationInFrames={hermitPlate.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="SessionExpiration" component={sessionExpiration.Video} durationInFrames={sessionExpiration.frames} fps={FPS} width={1920} height={1080} />
    <Composition id="LogInjection" component={logInjection.Video} durationInFrames={logInjection.frames} fps={FPS} width={1920} height={1080} />
    {Object.entries(THUMBS).map(([id, thumb]) => (
      <Still key={id} id={`thumb-${id}`} component={Thumbnail} defaultProps={{ thumb }} width={1280} height={720} />
    ))}
  </>
);

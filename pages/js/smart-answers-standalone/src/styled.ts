import { Searchstax } from "@searchstax-inc/searchstudio-ux-js";
import { config } from "./config";

const searchstax = new Searchstax();

searchstax.initialize(config);

searchstax.addAnswerWidget("searchstax-answer-container", {
  showMoreAfterWordCount: 100,
  isFullScreenConversation: false,
  templates: {
    main: {
      template: `
        {{#shouldShowAnswer}}
        <div class="searchstax-answer-wrap">
            <div class="searchstax-answer-icon"></div>
            <div>
                <div class="searchstax-answer-container {{#showMoreButtonVisible}}searchstax-answer-show-more{{/showMoreButtonVisible}}">
                    <h2 class="searchstax-answer-title">Smart Answers</h2>
                    {{#shouldShowAnswerError}}
                        <div class="searchstax-answer-error">{{{answerErrorMessage}}}</div>
                    {{/shouldShowAnswerError}}
                    <div class="searchstax-answer-description">
                        {{{fullAnswerFormatted}}}
                        {{^showMoreButtonVisible}}
                            {{#answerLoading}}
                                <div class="searchstax-answer-loading"></div>
                            {{/answerLoading}}
                        {{/showMoreButtonVisible}}
                    </div>
                </div>

                {{#showMoreButtonVisible}}
                    <div class="searchstax-answer-load-more-button-container">
                        {{#answerLoading}}
                            <div class="searchstax-answer-loading"></div>
                        {{/answerLoading}}
                        <button class="searchstax-answer-load-more-button">Show More</button>
                    </div>
                {{/showMoreButtonVisible}}
            </div>
            <div class="searchstax-answer-footer">
                <div id="feedbackWidgetContainer"></div>
                <div class="searchstax-lightweight-widget-separator-inline"></div>
                <p class="searchstax-disclaimer">Generative AI is Experimental</p>
            </div>

            {{^answerLoading}}
                {{#isConversation}}
                    {{#isFullScreenConversation}}
                        <dialog class="searchstax-conversation-container searchstax-conversation-container-full-screen" aria-label="Ask SearchStax">
                    {{/isFullScreenConversation}}
                    {{^isFullScreenConversation}}
                        <div class="searchstax-conversation-container">
                    {{/isFullScreenConversation}}
                    {{#showConversationHeader}}
                        <div class="searchstax-conversation-full-screen-header">
                            <button type="button" class="searchstax-conversation-back-to-results">Back to results</button>
                            <h1 class="searchstax-conversation-full-screen-title">Ask SearchStax</h1>
                            <div class="searchstax-conversation-full-screen-header-spacer" aria-hidden="true"></div>
                        </div>
                    {{/showConversationHeader}}
                    {{#showConversationMessages}}
                        <div class="searchstax-conversation-messages-container" role="log" aria-label="Conversation history" aria-relevant="additions" aria-atomic="false">
                            {{#conversationMessages}}
                                <div class="searchstax-conversation-messages-container-message {{messageClass}}"{{#isStreaming}} aria-hidden="true"{{/isStreaming}}>
                                    {{{formattedMessage}}}
                                </div>
                            {{/conversationMessages}}
                        </div>
                    {{/showConversationMessages}}
                    {{#showConversationInput}}
                        {{#showConversationMessages}}
                            <div class="searchstax-conversation-separator"></div>
                        {{/showConversationMessages}}
                        <div class="searchstax-conversation-input-container">
                            <input type="text" id="searchstax-conversation-input" class="searchstax-conversation-input" placeholder="Ask a follow-up question" aria-label="Ask a follow-up question" {{#isFullScreenConversation}}autofocus{{/isFullScreenConversation}} />
                            <button type="button" class="searchstax-conversation-search-icon searchstax-search-icon" aria-label="Submit follow-up question"></button>
                        </div>
                    {{/showConversationInput}}
                    {{#isFullScreenConversation}}</dialog>{{/isFullScreenConversation}}
                    {{^isFullScreenConversation}}</div>{{/isFullScreenConversation}}
                {{/isConversation}}
            {{/answerLoading}}
        </div>
        {{/shouldShowAnswer}}
        `,
    },
  },
  feedbackwidget: {
    renderFeedbackWidget: true,
    thumbsUpValue: 10,
    thumbsDownValue: 0,
    lightweightTemplateOverride: `
      <div class="searchstax-lightweight-widget-container">
        <button type="button" class="searchstax-lightweight-widget-thumbs-up {{#thumbsUpActive}}active{{/thumbsUpActive}}" aria-label="Helpful" aria-pressed="{{#thumbsUpActive}}true{{/thumbsUpActive}}{{^thumbsUpActive}}false{{/thumbsUpActive}}">
          <svg aria-hidden="true" width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M4.85079 7.59996L7.83141 1C8.4243 1 8.9929 1.23178 9.41213 1.64436C9.83136 2.05694 10.0669 2.61651 10.0669 3.19999V6.1333H14.2845C14.5005 6.13089 14.7145 6.17474 14.9116 6.26179C15.1087 6.34885 15.2842 6.47704 15.426 6.63747C15.5677 6.79791 15.6723 6.98676 15.7326 7.19094C15.7928 7.39513 15.8072 7.60975 15.7748 7.81996L14.7465 14.4199C14.6926 14.7696 14.5121 15.0884 14.2382 15.3175C13.9643 15.5466 13.6156 15.6706 13.2562 15.6666H4.85079M4.85079 7.59996V15.6666M4.85079 7.59996H2.61531C2.22006 7.59996 1.84099 7.75448 1.5615 8.02953C1.28201 8.30458 1.125 8.67763 1.125 9.06661V14.1999C1.125 14.5889 1.28201 14.9619 1.5615 15.237C1.84099 15.512 2.22006 15.6666 2.61531 15.6666H4.85079" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
        <div class="searchstax-lightweight-widget-separator"></div>
        <button type="button" class="searchstax-lightweight-widget-thumbs-down {{#thumbsDownActive}}active{{/thumbsDownActive}}" aria-label="Not helpful" aria-pressed="{{#thumbsDownActive}}true{{/thumbsDownActive}}{{^thumbsDownActive}}false{{/thumbsDownActive}}">
          <svg aria-hidden="true" width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12.1492 9.06801L9.16859 15.668C8.5757 15.668 8.0071 15.4362 7.58787 15.0236C7.16864 14.611 6.93311 14.0515 6.93311 13.468V10.5347H2.71552C2.4995 10.5371 2.28552 10.4932 2.08842 10.4062C1.89132 10.3191 1.71581 10.1909 1.57405 10.0305C1.43229 9.87006 1.32766 9.6812 1.26743 9.47702C1.2072 9.27284 1.19279 9.05822 1.22521 8.84801L2.25353 2.24806C2.30742 1.89833 2.48793 1.57955 2.76179 1.35046C3.03566 1.12136 3.38443 0.997398 3.74384 1.0014H12.1492M12.1492 9.06801V1.0014M12.1492 9.06801H14.3847C14.7799 9.06801 15.159 8.91349 15.4385 8.63844C15.718 8.36339 15.875 7.99034 15.875 7.60135V2.46805C15.875 2.07907 15.718 1.70602 15.4385 1.43097C15.159 1.15592 14.7799 1.0014 14.3847 1.0014H12.1492" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
      </div>
      `,
  },
});

function bindSearchForm() {
  const searchForm = document.getElementById(
    "custom-search-form",
  ) as HTMLFormElement | null;
  const queryInput = document.getElementById(
    "custom-query-input",
  ) as HTMLInputElement | null;

  if (!searchForm || !queryInput) {
    return;
  }

  searchForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const query = queryInput.value.trim();
    if (query.length === 0) {
      queryInput.focus();
      return;
    }

    searchstax.executeSearch(query);
  });
}

bindSearchForm();
